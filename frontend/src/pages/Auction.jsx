import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AuctionCard from '../components/AuctionCard'
import Loader from '../components/Loader'

const Auction = () => {
  const [auctions, setAuctions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAuctions()
  }, [])

  const loadAuctions = async () => {
    try {
      // Mock data - in production, fetch from API
      setTimeout(() => {
        setAuctions([
          {
            id: '1',
            itemName: 'AWP | Dragon Lore (Factory New)',
            itemImage: 'https://via.placeholder.com/400',
            currentBid: 8500,
            endTime: new Date(Date.now() + 3600000).toISOString()
          },
          {
            id: '2',
            itemName: '★ Karambit | Fade (Factory New)',
            itemImage: 'https://via.placeholder.com/400',
            currentBid: 3200,
            endTime: new Date(Date.now() + 7200000).toISOString()
          }
        ])
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Failed to load auctions:', error)
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gold mb-2">Auctions</h1>
        <p className="text-gold font-bold/70">Bid on rare CS:GO skins</p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader size="lg" />
        </div>
      ) : auctions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gold font-bold/70 text-lg">No active auctions</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auctions.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Auction
