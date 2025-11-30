import { motion } from 'framer-motion'
import SkinCard from './SkinCard'
import Loader from './Loader'

const InventoryGrid = ({ items, loading, onItemClick }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader size="lg" />
      </div>
    )
  }

  if (!items || items.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-20"
      >
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
          className="text-7xl mb-6"
        >
          🎮
        </motion.div>
        <p className="text-gold font-bold text-2xl mb-2">No items in inventory</p>
        <p className="text-grey-light font-semibold text-lg mb-6">Connect your Steam account to see your skins</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.href = '/marketplace'}
          className="px-6 py-3 bg-gradient-to-r from-cardano-blue to-purple-500 hover:from-cardano-lightblue hover:to-purple-400 text-white font-semibold rounded-lg transition-all"
        >
          Browse Marketplace
        </motion.button>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.itemId || index}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            delay: index * 0.05,
            type: "spring",
            stiffness: 100
          }}
        >
          <SkinCard
            skin={item}
            onClick={() => onItemClick && onItemClick(item)}
            showPrice={true}
          />
        </motion.div>
      ))}
    </div>
  )
}

export default InventoryGrid
