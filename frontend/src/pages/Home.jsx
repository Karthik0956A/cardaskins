import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'

const Home = () => {
  const videoRef = useRef(null)
  const [stats, setStats] = useState({
    totalTrades: 0,
    totalVolume: 0,
    activeUsers: 0
  })

  useEffect(() => {
    // Animated counter effect
    const animateCounter = (target, setter, duration = 2000) => {
      let start = 0
      const increment = target / (duration / 16)
      const timer = setInterval(() => {
        start += increment
        if (start >= target) {
          setter(target)
          clearInterval(timer)
        } else {
          setter(Math.floor(start))
        }
      }, 16)
    }

    animateCounter(1234, (val) => setStats(prev => ({ ...prev, totalTrades: val })))
    animateCounter(45678, (val) => setStats(prev => ({ ...prev, totalVolume: val })))
    animateCounter(567, (val) => setStats(prev => ({ ...prev, activeUsers: val })))

    // Video autoplay
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay failed, that's okay
      })
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="relative min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Counter-Strike/CS:GO Video Background from YouTube */}
        <div className="youtube-background">
          <iframe
            src="https://www.youtube.com/embed/wFGEMfyAQtI?autoplay=1&mute=1&loop=1&playlist=wFGEMfyAQtI&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1&enablejsapi=1&start=0"
            title="Counter-Strike Gameplay Background"
            frameBorder="0"
            allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
            allowFullScreen={false}
          />
        </div>
        
        {/* Fallback Gaming Background Image */}
        <div className="video-fallback-img absolute inset-0 w-full h-full -z-10" style={{ display: 'none' }}>
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80"
            alt="Counter-Strike Gaming Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Video overlay for better text readability */}
        <div className="video-overlay"></div>

        {/* Hero Content */}
        <div className="relative z-10 section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-5xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
            >
              Trade CS:GO Skins on
              <span className="block gradient-text-unity">Cardano Blockchain</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Experience instant settlements, private trades, and true NFT ownership. 
              The future of skin trading is here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link to="/marketplace" className="btn-unity text-lg">
                Start Trading
              </Link>
              <Link to="/mint" className="btn-secondary text-lg">
                Learn More
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <section className="section-container py-24 bg-dark-bg">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Why Choose CardaSkins?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built on Cardano's secure blockchain with cutting-edge technology
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >

          <motion.div variants={itemVariants} className="card-unity p-8">
            <div className="text-5xl mb-6">🔒</div>
            <h3 className="text-2xl font-bold mb-4 text-white">True Ownership</h3>
            <p className="text-gray-400 leading-relaxed">
              Your skins are minted as NFTs on Cardano. True ownership, provable authenticity, 
              and tradeable across platforms.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Showcase Section with Images */}
      <section className="section-container py-24 bg-dark-card">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Trade Your Favorite
              <span className="block gradient-text-unity">CS:GO Skins</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Connect your Steam inventory and transform your collection into tradeable NFTs. 
              From AK-47 Redlines to Dragon Lores, every skin is valuable.
            </p>
            <Link to="/inventory" className="btn-unity inline-block">
              View My Inventory
            </Link>
          </div>
          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80"
              alt="CS:GO Skin Collection"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </motion.div>
      </section>

      {/* Video Showcase */}
      <section className="section-container py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            See It In Action
          </h2>
          <p className="text-xl text-gray-400">
            Watch how easy it is to trade skins on Cardano
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="relative aspect-video">
            <video
              className="w-full h-full object-cover"
              controls
              poster="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80"
            >
              <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="section-container py-24 bg-dark-bg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          <motion.div variants={itemVariants} className="text-center">
            <motion.h3
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="text-6xl font-bold gradient-text-unity mb-4"
            >
              {stats.totalTrades.toLocaleString()}+
            </motion.h3>
            <p className="text-xl text-gray-400">Total Trades</p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="text-center">
            <motion.h3
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
              className="text-6xl font-bold gradient-text-unity mb-4"
            >
              {stats.totalVolume.toLocaleString()}+
            </motion.h3>
            <p className="text-xl text-gray-400">t₳ Traded</p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="text-center">
            <motion.h3
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
              className="text-6xl font-bold gradient-text-unity mb-4"
            >
              {stats.activeUsers.toLocaleString()}+
            </motion.h3>
            <p className="text-xl text-gray-400">Active Traders</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Image Gallery Section */}
      <section className="section-container py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Featured Collections
          </h2>
          <p className="text-xl text-gray-400">
            Discover rare and valuable skins from our marketplace
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Rare Knives', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80' },
            { title: 'AWP Collection', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80' },
            { title: 'AK-47 Skins', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80' }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="gallery-item group relative"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container py-24 bg-gradient-to-r from-unity-primary to-unity-secondary rounded-3xl my-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Start Trading?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of traders already using CardaSkins to trade their CS:GO skins on Cardano
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/marketplace" className="btn-secondary bg-white text-unity-primary hover:bg-gray-100">
              Browse Marketplace
            </Link>
            <Link to="/mint" className="btn-secondary border-white text-white">
              Mint Your First Skin
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default Home