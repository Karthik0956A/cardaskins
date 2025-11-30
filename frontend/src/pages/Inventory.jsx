import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import InventoryGrid from '../components/InventoryGrid'
import Loader from '../components/Loader'
import { inventoryAPI, steamAPI } from '../utils/api'

const Inventory = () => {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const steamUser = localStorage.getItem('steamUser')
    if (!steamUser) {
      navigate('/login')
      return
    }

    const userData = JSON.parse(steamUser)
    setUser(userData)
    loadInventory(userData.steamId)
  }, [navigate])

  const loadInventory = async (steamId) => {
    try {
      setLoading(true)
      
      // SIMPLE: Get items from API
      let apiItems = []
      try {
        const response = await inventoryAPI.getMyInventory()
        if (response.data.success) {
          apiItems = response.data.items || []
        } else {
          // Fallback to direct Steam API
          const steamResponse = await steamAPI.getInventory(steamId)
          if (steamResponse.data.success) {
            apiItems = steamResponse.data.items || []
          }
        }
      } catch (error) {
        console.error('Failed to load inventory from API:', error)
        // Fallback to direct Steam API
        try {
          const steamResponse = await steamAPI.getInventory(steamId)
          if (steamResponse.data.success) {
            apiItems = steamResponse.data.items || []
          }
        } catch (steamError) {
          console.error('Steam API also failed:', steamError)
        }
      }
      
      // SIMPLE: Get purchased items from localStorage
      const purchasedItems = JSON.parse(localStorage.getItem('purchasedItems') || '[]')
      const userPurchasedItems = purchasedItems.filter(item => item.steamId === steamId)
      
      // SIMPLE: Merge API items + purchased items
      const allItems = [...apiItems, ...userPurchasedItems]
      
      // Remove duplicates (keep purchased items if duplicate)
      const itemMap = new Map()
      allItems.forEach(item => {
        if (!itemMap.has(item.itemId)) {
          itemMap.set(item.itemId, item)
        }
      })
      
      setItems(Array.from(itemMap.values()))
    } catch (error) {
      console.error('Failed to load inventory:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleItemClick = (item) => {
    navigate(`/mint?itemId=${item.itemId}`)
  }

  return (
    <div className="min-h-screen relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg/95 to-dark-bg"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,215,0,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(99,102,241,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <motion.h1 
                className="text-5xl md:text-6xl font-bold mb-3"
                style={{
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                My Inventory
              </motion.h1>
              {user && (
                <p className="text-grey-light font-semibold text-lg">
                  Logged in as <span className="text-gold font-bold">{user.username}</span>
                </p>
              )}
            </div>
            
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card-unity backdrop-blur-md p-6 mt-6 md:mt-0"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-1">{items.length}</div>
                <div className="text-grey-light font-semibold text-sm uppercase tracking-wider">
                  {items.length === 1 ? 'Item' : 'Items'}
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            <span className="text-white font-semibold text-sm">Quick Actions:</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-grey-tint/50 hover:bg-grey-tint text-white font-semibold rounded-lg transition-colors backdrop-blur-sm border border-white/10 text-sm"
            >
              🔄 Refresh
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/marketplace')}
              className="px-4 py-2 bg-gradient-to-r from-cardano-blue to-purple-500 hover:from-cardano-lightblue hover:to-purple-400 text-white font-semibold rounded-lg transition-all text-sm"
            >
              🛒 Browse Marketplace
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Inventory Grid */}
        <InventoryGrid
          items={items}
          loading={loading}
          onItemClick={handleItemClick}
        />
      </div>
    </div>
  )
}

export default Inventory
