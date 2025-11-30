import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import MemeDisplay from '../components/MemeDisplay'
import Loader from '../components/Loader'
import { memeAPI } from '../utils/api'

const MemeMode = () => {
  const [memes, setMemes] = useState([])
  const [loading, setLoading] = useState(true)
  const [unlockedMemes, setUnlockedMemes] = useState(new Set())

  useEffect(() => {
    loadMemes()
  }, [])

  const loadMemes = async () => {
    try {
      const response = await memeAPI.getMemes()
      if (response.data.success) {
        setMemes(response.data.memes || [])
      }
    } catch (error) {
      console.error('Failed to load memes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMemeClick = (meme) => {
    setUnlockedMemes(new Set([...unlockedMemes, meme.id]))
    
    // Play sound effect (mock)
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPSgjMGHm7A7+OZURAJRpzg8sJsJQUwhs/z04Q1Bh9twe/km1AQDEWf3/LBbiUFMYbR89ODMwYebsDv45lREAlGneDywmwlBTOHz/PTgzUGH23B7+SbUBANRZ/g8r9tJQUyhtHz0oMzBh5uwO/jmlEQCEad4PLCbCUFL4fP89OENQYebcHv5JtQEAxFn+Dyvm0lBTKG0fPSgzMGHm7A7+OaURAJRp3g8sJsJQUwh8/z04M1Bh9twe/km1AQDUWf4PK+bSUFMobR89KDMwYebsDv45pREAlGneDywmwlBTA=');
    audio.play().catch(() => {
      // Ignore audio play errors (browser restrictions)
    })
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Loader size="lg" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-gold mb-4">
          🎭 Meme Mode
        </h1>
        <p className="text-gold font-bold/70 text-lg">
          Click on memes to unlock achievements! Collect them all!
        </p>
        <p className="text-gold font-bold/50 text-sm mt-2">
          Unlocked: {unlockedMemes.size} / {memes.length}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {memes.map((meme, index) => (
          <motion.div
            key={meme.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <MemeDisplay
              meme={meme}
              onMemeClick={handleMemeClick}
            />
          </motion.div>
        ))}
      </div>

      {unlockedMemes.size === memes.length && memes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 p-8 rounded-lg text-center"
          >
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-4xl font-bold text-white mb-2">
              ALL MEMES UNLOCKED!
            </h2>
            <p className="text-white/90 text-lg">
              You are the ultimate Cardano meme collector!
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default MemeMode
