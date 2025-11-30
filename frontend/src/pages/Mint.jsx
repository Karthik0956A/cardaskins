import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { nftAPI, inventoryAPI } from '../utils/api'
import { getWalletAddress } from '../utils/wallet'
import Loader from '../components/Loader'

const Mint = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const itemId = searchParams.get('itemId')

  const [loading, setLoading] = useState(false)
  const [item, setItem] = useState(null)
  const [walletAddress, setWalletAddress] = useState('')
  const [minting, setMinting] = useState(false)

  useEffect(() => {
    loadItem()
    checkWallet()
  }, [itemId])

  const loadItem = async () => {
    if (!itemId) {
      setLoading(false)
      return
    }
    
    setLoading(true)
    try {
      const steamUser = localStorage.getItem('steamUser')
      if (!steamUser) {
        navigate('/login')
        setLoading(false)
        return
      }

      const user = JSON.parse(steamUser)
      
      // Use backend inventory API which syncs with MongoDB
      const response = await inventoryAPI.getMyInventory()
      if (response.data.success) {
        const foundItem = response.data.items.find(i => i.itemId === itemId)
        if (foundItem) {
          setItem(foundItem)
        } else {
          console.error('Item not found in inventory:', itemId)
          // Try alternative itemId formats (underscore vs hyphen)
          const altItemId1 = itemId.replace('_', '-')
          const altItemId2 = itemId.replace('-', '_')
          const altItem = response.data.items.find(i => 
            i.itemId === altItemId1 || 
            i.itemId === altItemId2 ||
            i.itemId.toLowerCase() === itemId.toLowerCase()
          )
          
          if (altItem) {
            setItem(altItem)
          } else {
            console.error('Item not found even with alternative formats')
            setLoading(false)
          }
        }
      }
    } catch (error) {
      console.error('Failed to load item:', error)
      setLoading(false)
    } finally {
      setLoading(false)
    }
  }

  const checkWallet = async () => {
    const addr = await getWalletAddress()
    if (addr) {
      setWalletAddress(addr)
    }
  }

  const handleMint = async () => {
    if (!walletAddress) {
      alert('Please connect your wallet first')
      return
    }

    if (!item) {
      alert('No item selected')
      return
    }

    // Get steamId from logged-in user
    const steamUser = localStorage.getItem('steamUser')
    if (!steamUser) {
      alert('Please login with Steam first')
      navigate('/login')
      return
    }

    const user = JSON.parse(steamUser)

    setMinting(true)
    try {
      const response = await nftAPI.mint({
        steamId: user.steamId,
        itemId: item.itemId,
        walletAddress: walletAddress
      })

      if (response.data.success) {
        alert(`NFT minted successfully! Policy ID: ${response.data.nft?.policyId || 'N/A'}`)
        navigate('/inventory')
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to mint NFT')
    } finally {
      setMinting(false)
    }
  }

  if (!itemId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gold mb-8">Mint NFT</h1>
          <div className="card p-8">
            <p className="text-grey-light font-semibold mb-4">
              No item selected for minting
            </p>
            <button
              onClick={() => navigate('/inventory')}
              className="btn-cardano"
            >
              Go to Inventory
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Loader size="lg" />
      </div>
    )
  }

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gold mb-8">Mint NFT</h1>
          <div className="card p-8">
            <p className="text-red-400 font-bold mb-4">
              Item not found in your inventory
            </p>
            <p className="text-grey-light font-semibold mb-4">
              Item ID: {itemId}
            </p>
            <p className="text-grey-light text-sm mb-6">
              Make sure you are logged in and the item exists in your inventory.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate('/inventory')}
                className="btn-cardano"
              >
                Go to Inventory
              </button>
              <button
                onClick={() => loadItem()}
                className="btn-steam"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="text-4xl font-bold text-gold mb-8">Mint NFT</h1>

        <div className="card mb-6">
          <div className="flex items-start space-x-6">
            <img
              src={item.image || 'https://via.placeholder.com/200'}
              alt={item.name}
              className="w-48 h-48 object-cover rounded"
            />
            <div className="flex-grow">
              <h2 className="text-2xl font-bold text-gold mb-2">{item.name}</h2>
              <div className="space-y-2 text-grey-light font-semibold">
                <p>Float: {item.float?.toFixed(3)}</p>
                <p>Wear: {item.wear}</p>
                <p>Rarity: {item.rarity}</p>
                <p className="text-gold font-bold">Value: ${item.valueUSD?.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {!walletAddress ? (
          <div className="card text-center p-8">
            <p className="text-gold font-bold mb-4">Please connect your Cardano wallet to mint this NFT</p>
            <button
              onClick={() => navigate('/inventory')}
              className="btn-cardano"
            >
              Connect Wallet
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="mb-6">
              <label className="block text-gold font-bold mb-2">Wallet Address</label>
              <input
                type="text"
                value={walletAddress}
                readOnly
                className="w-full px-4 py-2 bg-grey-tint border border-grey-dark rounded text-gold font-mono text-sm"
              />
            </div>

            <button
              onClick={handleMint}
              disabled={minting}
              className="w-full btn-cardano"
            >
              {minting ? 'Minting NFT...' : 'Mint NFT'}
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default Mint
