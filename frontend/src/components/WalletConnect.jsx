import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  disconnectWallet, 
  isWalletConnected, 
  getWalletAddress, 
  getWalletInfo,
  reconnectWallet,
  getConnectedWalletName,
  getADABalance
} from '../utils/wallet'
import { authAPI } from '../utils/api'
import WalletSelector from './WalletSelector'

const WalletConnect = () => {
  const [connected, setConnected] = useState(false)
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState(0)
  const [walletName, setWalletName] = useState('')
  const [showSelector, setShowSelector] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    checkWalletStatus()
    
    const handleAccountChange = async (e) => {
      setAddress(e.detail.address)
      await loadWalletInfo()
      // Sync new wallet address to backend
      if (e.detail.address) {
        await syncWalletWithBackend(e.detail.address)
      }
    }
    
    const handleDisconnect = () => {
      setConnected(false)
      setAddress('')
      setBalance(0)
      setWalletName('')
    }

    window.addEventListener('walletAccountChanged', handleAccountChange)
    window.addEventListener('walletDisconnected', handleDisconnect)
    window.addEventListener('balanceUpdated', checkWalletStatus)

    return () => {
      window.removeEventListener('walletAccountChanged', handleAccountChange)
      window.removeEventListener('walletDisconnected', handleDisconnect)
      window.removeEventListener('balanceUpdated', checkWalletStatus)
    }
  }, [])

  const checkWalletStatus = async () => {
    setIsLoading(true)
    
    try {
      if (isWalletConnected()) {
        const addr = await getWalletAddress()
        const name = getConnectedWalletName()
        
        setAddress(addr)
        setWalletName(name || 'Wallet')
        setConnected(true)
        
        // Fetch balance with better error handling
        try {
          const balance = await getADABalance()
          console.log(`💰 Wallet balance loaded: ${balance} t₳`)
          setBalance(balance)
          
          // If balance is 0, try refreshing after a short delay
          if (balance === 0) {
            console.log('⚠️ Balance is 0, will retry after 1 second...')
            setTimeout(async () => {
              try {
                const retryBalance = await getADABalance()
                console.log(`💰 Retry balance: ${retryBalance} t₳`)
                if (retryBalance > 0) {
                  setBalance(retryBalance)
                }
              } catch (e) {
                console.error('Retry balance fetch failed:', e)
              }
            }, 1000)
          }
        } catch (error) {
          console.error('❌ Error fetching balance:', error)
          setBalance(0)
        }
        
        // Sync with backend
        if (addr) {
          syncWalletWithBackend(addr).catch(err => console.warn('Wallet sync failed:', err))
        }
      } else {
        setConnected(false)
        setAddress('')
        setBalance(0)
        setWalletName('')
      }
    } catch (error) {
      console.error('Error checking wallet status:', error)
      setConnected(false)
      setAddress('')
      setBalance(0)
      setWalletName('')
    }
    
    setIsLoading(false)
  }
  
  const syncWalletWithBackend = async (walletAddress) => {
    try {
      const steamUser = localStorage.getItem('steamUser')
      if (steamUser && walletAddress) {
        const user = JSON.parse(steamUser)
        await authAPI.connectWallet(user.steamId, walletAddress)
        console.log('✅ Wallet synced to backend')
      }
    } catch (error) {
      console.error('⚠️ Failed to sync wallet to backend:', error)
      // Don't block user - wallet is still connected locally
    }
  }

  const loadWalletInfo = async () => {
    try {
      console.log('📊 Loading wallet info...')
      const info = await getWalletInfo()
      if (info) {
        console.log('✅ Wallet info loaded:', { address: info.address?.substring(0, 20) + '...', balance: info.balance, name: info.name })
        setAddress(info.address)
        setBalance(info.balance || 0)  // Ensure balance is set (default to 0 if undefined)
        setWalletName(info.name)
        setConnected(true)
        
        // If balance is 0, try fetching it again
        if (!info.balance || info.balance === 0) {
          console.log('⚠️ Balance is 0 in wallet info, attempting to fetch directly...')
          try {
            const directBalance = await getADABalance()
            console.log(`💰 Direct balance fetch: ${directBalance} t₳`)
            if (directBalance > 0) {
              setBalance(directBalance)
            }
          } catch (err) {
            console.warn('Direct balance fetch failed:', err)
          }
        }
        
        await syncWalletWithBackend(info.address)
      } else {
        console.warn('⚠️ No wallet info returned')
        setConnected(false)
        setAddress('')
        setBalance(0)
        setWalletName('')
      }
    } catch (error) {
      console.error('❌ Error loading wallet info:', error)
      setConnected(false)
      setAddress('')
      setBalance(0)
      setWalletName('')
    }
  }

  const handleConnect = () => {
    setShowSelector(true)
  }

  const handleWalletConnected = async (result) => {
    setConnected(true)
    setAddress(result.address)
    setWalletName(result.wallet)
    setShowSelector(false)
    
    // Load wallet info (includes balance)
    await loadWalletInfo()
    
    // Sync wallet address to backend
    await syncWalletWithBackend(result.address)
    
    // Refresh balance again after a short delay to ensure it's loaded
    setTimeout(async () => {
      try {
        const balance = await getADABalance()
        console.log(`💰 Balance after connection: ${balance} t₳`)
        setBalance(balance)
      } catch (error) {
        console.error('Error refreshing balance after connection:', error)
      }
    }, 500)
  }

  const handleDisconnect = () => {
    disconnectWallet()
    setConnected(false)
    setAddress('')
    setBalance(0)
    setWalletName('')
  }

  const handleRefreshBalance = async () => {
    if (!connected || !address) return
    
    setRefreshing(true)
    try {
      console.log('🔄 Manually refreshing balance...')
      const newBalance = await getADABalance()
      console.log(`💰 Refreshed balance: ${newBalance} t₳`)
      setBalance(newBalance)
      
      // Trigger balance update event
      window.dispatchEvent(new CustomEvent('balanceUpdated'))
    } catch (error) {
      console.error('❌ Error refreshing balance:', error)
      alert('Failed to refresh balance. Check console for details.')
    } finally {
      setRefreshing(false)
    }
  }

  const shortenAddress = (addr) => {
    if (!addr) return ''
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`
  }

  const formatBalance = (bal) => {
    if (bal === 0) return '0'
    if (bal < 0.01) return '< 0.01'
    return bal.toFixed(2)
  }

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (isLoading) {
    return (
      <div className="w-32 h-10 bg-white/5 rounded-lg animate-pulse"></div>
    )
  }

  const displayConnected = connected && address

  return (
    <div className="relative">
      <AnimatePresence>
        {showSelector && (
          <WalletSelector
            onWalletConnected={handleWalletConnected}
            onClose={() => setShowSelector(false)}
          />
        )}
      </AnimatePresence>
      
      {displayConnected ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center space-x-3"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={copyAddress}
            className="glass-card px-4 py-2 rounded-lg border border-gold/30 cursor-pointer group relative"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping opacity-75"></div>
              </div>
              <div className="text-left">
                <div className="text-gold text-xs font-mono font-bold">
                  {shortenAddress(address)}
                </div>
                <div className="text-white/60 text-xs font-semibold">
                  {formatBalance(balance)} t₳
                </div>
              </div>
            </div>
            
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gold text-black px-3 py-1 rounded text-xs font-bold whitespace-nowrap"
                >
                  Copied!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          {walletName && (
            <span className="text-white/60 text-xs font-semibold hidden md:block">
              {walletName}
            </span>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRefreshBalance}
            disabled={refreshing}
            className="text-white/60 hover:text-gold transition-colors text-sm font-bold px-3 py-1 rounded-lg hover:bg-gold/10 disabled:opacity-50"
            title="Refresh balance"
          >
            {refreshing ? '⏳' : '🔄'}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDisconnect}
            className="text-white/60 hover:text-gold transition-colors text-sm font-bold px-3 py-1 rounded-lg hover:bg-gold/10"
            title="Disconnect wallet"
          >
            Disconnect
          </motion.button>
        </motion.div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleConnect}
          className="btn-gold text-sm px-6 py-2"
        >
          Connect Wallet
        </motion.button>
      )}
    </div>
  )
}

export default WalletConnect