import { useState, useEffect } from 'react'
import {
  isWalletConnected,
  getWalletInfo,
  getWalletAddress,
  connectWallet,
  disconnectWallet,
  getADABalance,
  reconnectWallet
} from '../utils/wallet'
import { authAPI } from '../utils/api'

export const useWallet = () => {
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadWallet()
    
    // Listen for wallet events
    const handleAccountChange = async () => {
      await loadWallet()
    }
    
    const handleDisconnect = () => {
      setWallet(null)
    }

    window.addEventListener('walletAccountChanged', handleAccountChange)
    window.addEventListener('walletDisconnected', handleDisconnect)

    return () => {
      window.removeEventListener('walletAccountChanged', handleAccountChange)
      window.removeEventListener('walletDisconnected', handleDisconnect)
    }
  }, [])

  const loadWallet = async () => {
    try {
      setLoading(true)
      setError(null)
      
      if (isWalletConnected()) {
        // Try to reconnect
        const reconnectResult = await reconnectWallet()
        if (!reconnectResult.success) {
          // Still load from localStorage if reconnect fails
        }
        
        const info = await getWalletInfo()
        if (info) {
          setWallet(info)
        } else {
          // Fallback to basic info
          const address = await getWalletAddress()
          if (address) {
            setWallet({
              address,
              connected: true,
              balance: 0
            })
          }
        }
      }
    } catch (err) {
      console.error('Error loading wallet:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const connect = async (walletName = null) => {
    try {
      setLoading(true)
      setError(null)
      
      const result = await connectWallet(walletName)
      if (result.success) {
        const info = await getWalletInfo()
        setWallet(info)
        
        // Sync wallet with backend if user is logged in
        await syncWalletWithBackend(result.address)
        
        return result
      } else {
        setError(result.error)
        throw new Error(result.error)
      }
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const disconnect = () => {
    disconnectWallet()
    setWallet(null)
    setError(null)
  }

  const refreshBalance = async () => {
    if (!wallet || !wallet.connected) return
    
    try {
      const balance = await getADABalance()
      setWallet(prev => ({ ...prev, balance }))
    } catch (err) {
      console.error('Error refreshing balance:', err)
    }
  }

  const syncWalletWithBackend = async (address) => {
    try {
      const steamUser = localStorage.getItem('steamUser')
      if (steamUser) {
        const user = JSON.parse(steamUser)
        await authAPI.login(user.username) // This will sync the wallet
      }
    } catch (err) {
      console.error('Error syncing wallet with backend:', err)
    }
  }

  return {
    wallet,
    loading,
    error,
    connected: wallet?.connected || false,
    address: wallet?.address || null,
    balance: wallet?.balance || 0,
    walletName: wallet?.name || null,
    connect,
    disconnect,
    refreshBalance
  }
}

export default useWallet

