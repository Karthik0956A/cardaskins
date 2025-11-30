import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getAvailableWallets, connectWallet, SUPPORTED_WALLETS } from '../utils/wallet'

const WalletSelector = ({ onWalletConnected, onClose }) => {
  const [availableWallets, setAvailableWallets] = useState([])
  const [connecting, setConnecting] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const wallets = getAvailableWallets()
    setAvailableWallets(wallets)
    
    if (wallets.length === 0) {
      setError('No Cardano wallets detected. Please install Eternl wallet extension or another supported wallet.')
    }
  }, [])

  const handleWalletSelect = async (walletName) => {
    setConnecting(walletName)
    setError('')

    try {
      const result = await connectWallet(walletName)
      if (result.success) {
        if (onWalletConnected) {
          onWalletConnected(result)
        }
        if (onClose) {
          onClose()
        }
      } else {
        setError(result.error || 'Failed to connect wallet')
      }
    } catch (err) {
      setError(err.message || 'Connection failed')
    } finally {
      setConnecting(null)
    }
  }

  const getWalletInfo = (walletName) => {
    return SUPPORTED_WALLETS.find(w => w.name === walletName)
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-card border border-grey-dark rounded-lg p-6 max-w-md w-full"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gold">Connect Wallet</h2>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gold hover:text-red-400 transition-colors text-xl font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="space-y-3">
          {availableWallets.length > 0 ? (
            availableWallets.map((wallet) => {
              const walletInfo = getWalletInfo(wallet.name)
              return (
                <motion.button
                  key={wallet.name}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleWalletSelect(wallet.name)}
                  disabled={connecting !== null}
                  className="w-full flex items-center justify-between p-4 bg-grey-tint hover:bg-grey-tint50 border border-grey-dark rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{walletInfo?.icon || '🔷'}</span>
                    <div className="text-left">
                      <div className="text-gold font-bold">
                        {walletInfo?.displayName || wallet.name}
                      </div>
                      {walletInfo && (
                        <div className="text-grey-light text-sm font-semibold">
                          Click to connect
                        </div>
                      )}
                    </div>
                  </div>
                  {connecting === wallet.name && (
                    <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                  )}
                </motion.button>
              )
            })
          ) : (
            <div className="text-center py-8">
              <p className="text-grey-light font-semibold mb-4">
                No wallets detected. Install one of these:
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {SUPPORTED_WALLETS.map((wallet) => {
                  const walletLinks = {
                    lace: 'https://www.lace.io/',
                    nami: 'https://namiwallet.io/',
                    eternl: 'https://eternl.io/',
                    flint: 'https://flint-wallet.com/',
                    yoroi: 'https://yoroi-wallet.com/',
                    gero: 'https://gerowallet.io/',
                    nufi: 'https://nu.fi/',
                    typhon: 'https://typhonwallet.io/'
                  }
                  return (
                    <a
                      key={wallet.name}
                      href={walletLinks[wallet.name] || `https://www.google.com/search?q=${wallet.name}+cardano+wallet`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:text-gold-light font-bold transition-colors"
                    >
                      {wallet.icon} {wallet.displayName}
                    </a>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-grey-light text-xs">
          <p>By connecting, you agree to CardaSkins Terms of Service</p>
        </div>
      </motion.div>
    </div>
  )
}

export default WalletSelector
