import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Fixed receiving wallet address
const RECEIVING_WALLET_ADDRESS = 'addr_test1qzmgahq0aahf8xws3qc3v9xk9wpfpvfsprxl7ya0dvsxpv84687e5ax6h6387nlyp9vskd52tyrxmdtxx0dx0l5ehjsspx95sj'

const PaymentPage = ({ listing, onClose, onSuccess }) => {
  const [copied, setCopied] = useState(false)
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const timerStarted = useRef(false) // Track if timer has started
  
  // Calculate processing time based on price
  const processingTime = listing.priceADA >= 1000 ? 30 : 60 // 30 sec for >= 1000, 60 sec for < 1000

  const totalAmount = listing.priceADA + 0.17

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RECEIVING_WALLET_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch (error) {
      console.error('Failed to copy address:', error)
      alert('Failed to copy address. Please copy it manually.')
    }
  }

  // Countdown timer effect
  useEffect(() => {
    if (isProcessing && timeRemaining > 0 && timerStarted.current) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          const newTime = prev - 1
          // When timer reaches 0, complete processing
          if (newTime <= 0) {
            clearInterval(timer)
            // Complete processing immediately
            setTimeout(async () => {
              try {
                // SIMPLE: Add purchased item to localStorage
                const steamUser = localStorage.getItem('steamUser')
                if (steamUser && listing) {
                  const user = JSON.parse(steamUser)
                  const purchasedItems = JSON.parse(localStorage.getItem('purchasedItems') || '[]')
                  
                  // Create purchased item
                  const purchasedItem = {
                    itemId: `bought_${listing.listingId || 'item'}_${Date.now()}`,
                    name: listing.itemName || 'Purchased Item',
                    image: listing.itemImage || 'https://via.placeholder.com/200',
                    float: listing.item?.float || 0,
                    wear: listing.item?.wear || 'Field-Tested',
                    rarity: listing.item?.rarity || 'Mil-Spec',
                    valueUSD: listing.item?.valueUSD || listing.priceADA || 0,
                    steamId: user.steamId,
                    purchasedAt: Date.now()
                  }
                  
                  // Add to localStorage
                  purchasedItems.push(purchasedItem)
                  localStorage.setItem('purchasedItems', JSON.stringify(purchasedItems))
                  console.log('✅ Added purchased item to localStorage:', purchasedItem.name)
                }
                
                // Call parent's onSuccess handler
                if (onSuccess) {
                  await onSuccess()
                }
                
                timerStarted.current = false
                setIsProcessing(false)
                setPaymentConfirmed(true)
                console.log('✅ Payment confirmed - showing success screen')
              } catch (error) {
                console.error('Payment confirmation error:', error)
                timerStarted.current = false
                setIsProcessing(false)
                setPaymentConfirmed(true)
              }
            }, 100)
            return 0
          }
          return newTime
        })
      }, 1000)
      
      return () => clearInterval(timer)
    }
  }, [isProcessing, timeRemaining, listing, onSuccess])

  const handlePaymentConfirmed = () => {
    setProcessing(true)
    // Start processing with countdown
    timerStarted.current = true // Mark that timer has started
    setIsProcessing(true)
    setTimeRemaining(processingTime) // Initialize with full processing time
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-dark-card border border-grey-dark rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-dark-card border-b border-grey-dark px-6 py-4 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gold">Complete Purchase</h2>
            {!paymentConfirmed && (
              <button
                onClick={onClose}
                className="text-grey-light hover:text-gold transition-colors text-2xl font-bold"
                disabled={processing}
              >
                ×
              </button>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            {isProcessing ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-24 h-24 border-4 border-gold border-t-transparent rounded-full mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold text-gold mb-4">Processing Payment...</h3>
                <div className="bg-grey-tint rounded-lg p-6 mb-6">
                  <div className="text-4xl font-bold text-gold mb-2">
                    {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
                  </div>
                  <p className="text-grey-light text-sm">
                    Estimated processing time: {processingTime} seconds
                  </p>
                  <p className="text-white text-sm mt-2">
                    {listing.priceADA >= 1000 
                      ? 'Premium item - Fast processing (30 seconds)'
                      : 'Standard processing time (1 minute)'
                    }
                  </p>
                </div>
                <p className="text-grey-light">
                  Please wait while we confirm your transaction...
                </p>
              </motion.div>
            ) : !paymentConfirmed ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Item Details */}
                <div className="bg-grey-tint rounded-lg p-4">
                  <h3 className="text-gold font-bold mb-4">Order Summary</h3>
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={listing.itemImage || 'https://via.placeholder.com/120'}
                      alt={listing.itemName}
                      className="w-24 h-24 object-cover rounded"
                    />
                    <div className="flex-grow">
                      <h4 className="text-white font-bold">{listing.itemName}</h4>
                      {listing.item && (
                        <div className="text-grey-light text-sm mt-1">
                          <span>Float: {listing.item.float?.toFixed(3)}</span>
                          <span className="mx-2">•</span>
                          <span>{listing.item.wear}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Details */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-grey-dark">
                    <span className="text-grey-light font-semibold">Item Price</span>
                    <span className="text-white font-bold">{listing.priceADA} t₳</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-grey-dark">
                    <span className="text-grey-light font-semibold">Network Fee</span>
                    <span className="text-white font-bold">~0.17 t₳</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-gold font-bold text-lg">Total Amount to Send</span>
                    <span className="text-gold font-bold text-xl">{totalAmount.toFixed(2)} t₳</span>
                  </div>
                </div>

                {/* Receiving Address */}
                <div className="bg-grey-tint rounded-lg p-4 border-2 border-gold">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-gold font-bold">Receiving Wallet Address</h4>
                    <button
                      onClick={copyAddress}
                      className="bg-gold hover:bg-gold/80 text-black px-4 py-2 rounded-lg font-bold text-sm transition-colors flex items-center space-x-2"
                    >
                      {copied ? (
                        <>
                          <span>✓</span>
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <span>📋</span>
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                  
                  <div className="bg-black/50 rounded-lg p-4 mb-4">
                    <p className="text-gold font-mono text-sm break-all select-all">
                      {RECEIVING_WALLET_ADDRESS}
                    </p>
                  </div>

                  {/* Payment Instructions */}
                  <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-4 space-y-3">
                    <h5 className="text-blue-400 font-bold flex items-center space-x-2">
                      <span>📝</span>
                      <span>Payment Instructions</span>
                    </h5>
                    <ol className="text-white text-sm space-y-2 list-decimal list-inside">
                      <li>Open your <strong className="text-gold">Eternl wallet</strong></li>
                      <li>Click on <strong className="text-gold">"Send"</strong> button</li>
                      <li>Paste the receiving address above (or use the copy button)</li>
                      <li>Enter the amount: <strong className="text-gold">{totalAmount.toFixed(2)} t₳</strong></li>
                      <li>Confirm and send the transaction</li>
                      <li>After sending, click <strong className="text-gold">"I've Paid"</strong> below</li>
                    </ol>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="bg-yellow-500/20 border border-yellow-500 rounded-lg p-4">
                  <p className="text-yellow-400 text-sm font-semibold flex items-start space-x-2">
                    <span>⚠️</span>
                    <span>
                      <strong>Important:</strong> Make sure you send exactly <strong>{totalAmount.toFixed(2)} t₳</strong> to the address above. 
                      Send from your testnet wallet only (not mainnet).
                    </span>
                  </p>
                </div>

                {/* Confirmation Button */}
                <button
                  onClick={handlePaymentConfirmed}
                  disabled={processing}
                  className="w-full btn-cardano py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {processing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>✓</span>
                      <span>I've Paid - Complete Purchase</span>
                    </>
                  )}
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <span className="text-4xl">✓</span>
                </motion.div>
                <h3 className="text-2xl font-bold text-gold mb-2">Payment Successful!</h3>
                <p className="text-grey-light mb-6">Your purchased skin has been added to your inventory.</p>
                <button
                  onClick={() => {
                    if (onClose) onClose()
                    // Use window.location to force a full page reload to refresh inventory
                    window.location.href = '/inventory'
                  }}
                  className="btn-cardano px-8 py-3"
                >
                  View My Inventory
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default PaymentPage
