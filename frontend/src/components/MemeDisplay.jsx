import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const MemeDisplay = ({ meme, onMemeClick }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const handleClick = () => {
    setIsFlipped(true)
    setUnlocked(true)
    if (onMemeClick) {
      onMemeClick(meme)
    }
    // Play sound effect (mock)
    console.log(`Playing sound: ${meme.sound}`)
    
    setTimeout(() => {
      setIsFlipped(false)
    }, 1000)
  }

  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="card"
        animate={{
          rotateY: isFlipped ? 180 : 0,
          rotateZ: isFlipped ? 5 : 0
        }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="text-center p-8">
          <motion.div
            className="text-6xl mb-4"
            animate={{
              scale: isFlipped ? [1, 1.2, 1] : 1,
              rotate: isFlipped ? [0, 10, -10, 0] : 0
            }}
            transition={{ duration: 0.6 }}
          >
            {meme.image}
          </motion.div>
          <h3 className="text-gold font-bold text-xl mb-2">{meme.title}</h3>
          <p className="text-gold font-bold">{meme.text}</p>
        </div>
      </motion.div>
      
      <AnimatePresence>
        {unlocked && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -top-4 -right-4 bg-gold text-black px-4 py-2 rounded-full font-bold text-sm neon-glow z-10"
          >
            Achievement Unlocked! 🏆
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default MemeDisplay
