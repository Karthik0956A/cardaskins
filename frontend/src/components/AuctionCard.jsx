import { motion } from 'framer-motion'

const AuctionCard = ({ auction }) => {
  const timeRemaining = auction.endTime
    ? Math.max(0, Math.floor((new Date(auction.endTime) - new Date()) / 1000 / 60))
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="card"
    >
      <div className="relative">
        <img
          src={auction.itemImage || 'https://via.placeholder.com/400x300'}
          alt={auction.itemName}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <div className="absolute top-4 right-4 bg-grey-tint px-3 py-1 rounded">
          <span className="text-red-400 font-bold">{timeRemaining}m left</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-gold font-bold text-lg mb-2">{auction.itemName}</h3>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-grey-light font-semibold text-sm">Current Bid</p>
            <p className="text-gold font-bold text-xl">{auction.currentBid || 0} t₳</p>
          </div>
          <button className="btn-cardano">Place Bid</button>
        </div>
      </div>
    </motion.div>
  )
}

export default AuctionCard
