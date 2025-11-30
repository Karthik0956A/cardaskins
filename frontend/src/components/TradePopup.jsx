import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const TradePopup = ({ isOpen, onClose, trade, onAccept, onDecline }) => {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-dark-card border border-grey-dark rounded-lg p-6 max-w-md w-full"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gold text-xl font-bold">Trade Offer</h2>
            <button
              onClick={onClose}
              className="text-gold hover:text-red-400 transition-colors font-bold"
            >
              ✕
            </button>
          </div>
          
          {trade && (
            <div className="space-y-4">
              <div className="bg-grey-tint rounded p-4">
                <p className="text-grey-light font-semibold text-sm mb-2">You will receive:</p>
                <div className="flex items-center space-x-3">
                  <img
                    src={trade.itemImage || 'https://via.placeholder.com/64'}
                    alt={trade.itemName}
                    className="w-16 h-16 rounded"
                  />
                  <div>
                    <p className="text-gold font-bold">{trade.itemName}</p>
                    <p className="text-gold font-bold">{trade.priceADA} t₳</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={onAccept}
                  className="flex-1 btn-steam"
                >
                  Accept Trade
                </button>
                <button
                  onClick={onDecline || onClose}
                  className="flex-1 bg-grey-tint hover:bg-grey-tint50 text-gold font-bold px-4 py-2 rounded transition-colors"
                >
                  Decline
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default TradePopup
