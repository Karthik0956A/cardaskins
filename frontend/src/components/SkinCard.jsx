import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const SkinCard = ({ skin, onClick, showPrice = false }) => {
  const getRarityColor = (rarity) => {
    const colors = {
      'Consumer Grade': 'text-gray-300 border-gray-500/30 bg-gray-500/10',
      'Industrial Grade': 'text-blue-300 border-blue-500/30 bg-blue-500/10',
      'Mil-Spec': 'text-blue-400 border-blue-500/40 bg-blue-500/15',
      'Restricted': 'text-purple-300 border-purple-500/30 bg-purple-500/10',
      'Classified': 'text-pink-300 border-pink-500/30 bg-pink-500/10',
      'Covert': 'text-red-300 border-red-500/30 bg-red-500/10',
      'Contraband': 'text-orange-300 border-orange-500/30 bg-orange-500/10'
    }
    return colors[rarity] || 'text-gray-300 border-gray-500/30 bg-gray-500/10'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
      className="skin-card cursor-pointer group relative overflow-hidden"
      onClick={onClick}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-gold/0 via-gold/0 to-gold/0 group-hover:from-gold/10 group-hover:via-gold/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
      
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <motion.img
          src={skin.image || 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=600&h=400&fit=crop'}
          alt={skin.name}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110 bg-grey-tint"
          loading="lazy"
          onError={(e) => {
            console.error('Skin image failed to load:', skin.image);
            if (!e.target.src.includes('data:image')) {
              e.target.src = 'data:image/svg+xml,%3Csvg width="400" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="300" fill="%231a1a1a"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="18" fill="%23ffffff" text-anchor="middle" dy=".3em"%3ESkin Image%3C/text%3E%3C/svg%3E';
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        {/* Rarity Badge */}
        <div className="absolute top-3 right-3">
          <span className={`badge ${getRarityColor(skin.rarity)}`}>
            {skin.rarity}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 relative z-10">
        <h3 className="text-neon-gold font-bold text-lg mb-3 truncate group-hover:text-gold-light transition-colors">
          {skin.name}
        </h3>
        
        <div className="flex justify-between items-center text-sm mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-white/60 font-semibold">Float:</span>
            <span className="text-gold font-bold">{skin.float?.toFixed(3) || 'N/A'}</span>
          </div>
          <span className="text-white/60 font-semibold">{skin.wear || 'N/A'}</span>
        </div>

        {showPrice && skin.valueUSD && (
          <div className="mt-4 pt-4 border-t border-gold/20">
            <div className="flex items-baseline space-x-2">
              <span className="text-white/60 text-sm">Price:</span>
              <span className="text-2xl font-black text-neon-gold">
                ${skin.valueUSD?.toFixed(2) || '0.00'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 border-2 border-gold/50 rounded-xl"></div>
      </div>
    </motion.div>
  )
}

export default SkinCard