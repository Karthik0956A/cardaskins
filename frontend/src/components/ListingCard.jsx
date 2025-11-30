import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ListingCard = ({ listing }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative"
    >
      <Link to={`/listing/${listing.listingId}`}>
        <div className="card-unity overflow-hidden h-full backdrop-blur-md">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-cardano-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Content */}
          <div className="relative p-6">
            <div className="flex items-start space-x-5">
              {/* Image */}
              <motion.div 
                className="relative w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-gold/20 group-hover:ring-gold/50 transition-all duration-300"
                whileHover={{ rotate: [0, -2, 2, 0], scale: 1.1 }}
              >
                <img
                  src={listing.itemImage || 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=200&h=200&fit=crop'}
                  alt={listing.itemName}
                  className="w-full h-full object-cover bg-grey-tint"
                  loading="lazy"
                  onError={(e) => {
                    console.error('Image failed to load:', listing.itemImage);
                    // Multiple fallbacks
                    if (!e.target.src.includes('data:image')) {
                      e.target.src = 'data:image/svg+xml,%3Csvg width="200" height="200" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="200" height="200" fill="%231a1a1a"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="14" fill="%23ffffff" text-anchor="middle" dy=".3em"%3EAK-47%3C/text%3E%3C/svg%3E';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-2">
                  {listing.private && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-gradient-to-r from-purple-500/90 to-pink-500/90 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center space-x-1 shadow-lg backdrop-blur-sm"
                    >
                      <span>🌙</span>
                      <span>Private</span>
                    </motion.span>
                  )}
                </div>
              </motion.div>

              {/* Info */}
              <div className="flex-grow min-w-0">
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-gold transition-colors">
                  {listing.itemName || 'CS:GO Skin'}
                </h3>
                
                {/* Item Details */}
                {listing.item && (
                  <div className="flex items-center space-x-3 mb-3 text-sm">
                    {listing.item.float !== undefined && (
                      <span className="text-grey-light font-semibold">
                        Float: <span className="text-gold font-bold">{listing.item.float?.toFixed(3)}</span>
                      </span>
                    )}
                    {listing.item.wear && (
                      <>
                        <span className="text-grey-dark">•</span>
                        <span className="text-grey-light font-semibold">{listing.item.wear}</span>
                      </>
                    )}
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <div>
                    <span className="text-grey-light text-sm font-semibold block mb-1">Price</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-bold text-gold">{listing.priceADA}</span>
                      <span className="text-gold font-semibold">t₳</span>
                    </div>
                    {listing.item?.valueUSD && (
                      <span className="text-grey-light text-xs font-semibold">
                        ≈ ${listing.item.valueUSD.toFixed(2)} USD
                      </span>
                    )}
                  </div>
                  
                  {/* Status Badge */}
                  <div className="text-right">
                    <span className="text-grey-light text-xs font-semibold block mb-1">Status</span>
                    <motion.div 
                      className={`px-4 py-2 rounded-lg text-xs font-bold ${
                        listing.status === 'active' 
                          ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30' 
                          : listing.status === 'sold' 
                          ? 'bg-grey-tint text-grey-light border border-grey-dark' 
                          : 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      {listing.status?.toUpperCase() || 'ACTIVE'}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hover Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ListingCard
