// Create a wallet wrapper that works directly with CIP-30 wallet API
// This avoids MeshSDK WASM loading issues
class WalletWrapper {
  constructor(walletApi) {
    this.api = walletApi
  }

  async getAddress() {
    const addresses = await this.api.getUsedAddresses()
    return addresses[0] || (await this.api.getUnusedAddresses())[0]
  }

  async getNetworkId() {
    return await this.api.getNetworkId()
  }

  async getBalance() {
    try {
      console.log('🔍 Starting balance calculation...')
      
      // First, try to use wallet's direct getBalance method if available (some wallets support this)
      if (this.api.getBalance && typeof this.api.getBalance === 'function') {
        try {
          const balance = await this.api.getBalance()
          console.log('✅ Got balance from wallet API directly:', balance)
          // Balance might already be in lovelace or ADA, handle both
          if (typeof balance === 'number') {
            // If balance is less than 1000, assume it's in ADA and convert
            if (balance < 1000) {
              const lovelace = balance * 1000000 // Convert t₳ to lovelace
              console.log(`💰 Converted ${balance} t₳ to ${lovelace} lovelace`)
              return lovelace
            }
            console.log(`💰 Balance is already in lovelace: ${balance}`)
            return balance // Assume it's already in lovelace
          }
        } catch (e) {
          console.warn('⚠️ Wallet getBalance() not available, falling back to UTXO calculation:', e.message)
        }
      }
      
      // Fallback: Calculate from UTXOs
      console.log('📊 Fetching UTXOs from wallet...')
      const utxos = await this.api.getUtxos()
      console.log(`📊 UTXOs received: ${utxos?.length || 0} UTXOs`)
      
      if (!utxos || utxos.length === 0) {
        console.warn('⚠️ No UTXOs found in wallet - wallet might be empty or on wrong network')
        return 0
      }
      
      // Calculate balance from UTXOs (CIP-30 format)
      let totalLovelace = 0
      
      // Log first few UTXOs for debugging
      console.log('🔍 Full UTXO array:', utxos)
      if (utxos.length > 0) {
        console.log('🔍 First UTXO structure:', JSON.stringify(utxos[0], null, 2))
        console.log('🔍 First UTXO keys:', Object.keys(utxos[0]))
      }
      
      for (let i = 0; i < utxos.length; i++) {
        const utxo = utxos[i]
        try {
          let utxoLovelace = 0
          
          // CIP-30 UTXO format variations:
          // Format 1: { tx_hash, index, amount: number }
          // Format 2: { tx_hash, index, amount: string }
          // Format 3: { tx_hash, index, amount: [{ unit: 'lovelace', quantity: 'string' }] }
          // Format 4: { tx_hash, index, amount: [{ unit: '', quantity: 'string' }] }
          // Format 5: Eternl specific format might be different
          
          if (utxo.amount !== undefined && utxo.amount !== null) {
            if (typeof utxo.amount === 'number') {
              utxoLovelace = utxo.amount
              console.log(`  UTXO ${i}: amount (number) = ${utxoLovelace} lovelace`)
            } else if (typeof utxo.amount === 'string') {
              const parsed = parseInt(utxo.amount, 10)
              if (!isNaN(parsed)) {
                utxoLovelace = parsed
                console.log(`  UTXO ${i}: amount (string) = ${utxoLovelace} lovelace`)
              }
            } else if (Array.isArray(utxo.amount)) {
              // Find lovelace in amount array
              for (const asset of utxo.amount) {
                if (!asset) continue
                
                // Check if this is lovelace
                const isLovelace = 
                  asset.unit === 'lovelace' || 
                  asset.unit === '' || 
                  !asset.unit ||
                  asset.unit === undefined ||
                  asset.unit === null
                
                if (isLovelace) {
                  const qty = typeof asset.quantity === 'string' 
                    ? parseInt(asset.quantity, 10) 
                    : (typeof asset.quantity === 'number' ? asset.quantity : 0)
                  
                  if (!isNaN(qty) && qty > 0) {
                    utxoLovelace += qty
                    console.log(`  UTXO ${i}: amount array - lovelace = ${qty}`)
                  }
                }
              }
            } else if (typeof utxo.amount === 'object') {
              // Handle object format: { lovelace: number } or similar
              if (utxo.amount.lovelace !== undefined) {
                utxoLovelace = parseInt(utxo.amount.lovelace, 10) || 0
                console.log(`  UTXO ${i}: amount.lovelace = ${utxoLovelace}`)
              } else if (utxo.amount.quantity !== undefined) {
                utxoLovelace = parseInt(utxo.amount.quantity, 10) || 0
                console.log(`  UTXO ${i}: amount.quantity = ${utxoLovelace}`)
              } else {
                // Try to find any numeric property that might be lovelace
                for (const key in utxo.amount) {
                  const value = utxo.amount[key]
                  if (typeof value === 'number' && value > 1000) {
                    utxoLovelace += value
                    console.log(`  UTXO ${i}: amount[${key}] = ${value}`)
                  }
                }
              }
            }
          }
          
          // Also check for direct value/lovelace properties
          if (utxo.lovelace !== undefined) {
            const lovelace = parseInt(utxo.lovelace, 10) || 0
            utxoLovelace += lovelace
            console.log(`  UTXO ${i}: utxo.lovelace = ${lovelace}`)
          }
          if (utxo.value !== undefined) {
            const value = typeof utxo.value === 'number' ? utxo.value : parseInt(utxo.value, 10)
            if (!isNaN(value) && value > 0) {
              utxoLovelace += value
              console.log(`  UTXO ${i}: utxo.value = ${value}`)
            }
          }
          
          totalLovelace += utxoLovelace
          
          if (utxoLovelace > 0) {
            console.log(`  ✅ UTXO ${i} parsed: ${utxoLovelace} lovelace`)
          }
          
        } catch (e) {
          console.warn(`⚠️ Failed to parse UTXO ${i}:`, e, 'UTXO:', utxo)
          continue
        }
      }
      
      const adaBalance = totalLovelace / 1000000
      console.log(`💰 Total balance calculated: ${totalLovelace} lovelace = ${adaBalance.toFixed(6)} t₳`)
      
      // If balance is still 0, log detailed warning with all UTXO info
      if (totalLovelace === 0 && utxos.length > 0) {
        console.error('⚠️ WARNING: Calculated balance is 0 but UTXOs exist!')
        console.error(`   Total UTXOs: ${utxos.length}`)
        console.error('   This might indicate a UTXO format we don\'t support yet.')
        console.error('   Full UTXO array:', JSON.stringify(utxos, null, 2))
        console.error('   First UTXO detailed:', JSON.stringify(utxos[0], null, 2))
        console.error('   First UTXO keys:', Object.keys(utxos[0] || {}))
        
        // Try alternative parsing methods for debugging
        for (let i = 0; i < Math.min(3, utxos.length); i++) {
          const utxo = utxos[i]
          console.error(`\n   UTXO ${i} Analysis:`)
          console.error('   - Type:', typeof utxo)
          console.error('   - Keys:', Object.keys(utxo))
          console.error('   - Amount type:', typeof utxo.amount)
          console.error('   - Amount value:', utxo.amount)
          if (utxo.value) console.error('   - Value:', utxo.value)
          if (utxo.lovelace) console.error('   - Lovelace:', utxo.lovelace)
          if (Array.isArray(utxo.amount)) {
            console.error('   - Amount array length:', utxo.amount.length)
            utxo.amount.forEach((asset, idx) => {
              console.error(`     Asset ${idx}:`, JSON.stringify(asset))
            })
          }
        }
      } else if (totalLovelace === 0 && utxos.length === 0) {
        console.warn('⚠️ No UTXOs found - wallet appears to be empty')
        console.warn('   Make sure your wallet is on the correct network (testnet/preprod)')
        console.warn('   Make sure you have testnet ADA (t₳) in your wallet')
      }
      
      return totalLovelace
    } catch (error) {
      console.error('❌ Error getting balance from UTXOs:', error)
      // Fallback: return 0 if we can't calculate
      return 0
    }
  }

  async signTx(tx, partialSign = false) {
    return await this.api.signTx(tx, partialSign)
  }

  async signData(address, payload) {
    return await this.api.signData(address, payload)
  }

  async submitTx(tx) {
    return await this.api.submitTx(tx)
  }
}

// Use direct wallet API wrapper for better compatibility
// MeshSDK can cause WASM loading issues, so we use CIP-30 directly
const loadMeshWallet = async () => {
  // Return null to always use WalletWrapper (more reliable)
  // If you need MeshSDK features, you can uncomment below
  /*
  try {
    const meshModule = await import('@meshsdk/core')
    if (meshModule && meshModule.MeshWallet) {
      return meshModule.MeshWallet
    }
  } catch (error) {
    console.warn('MeshSDK not available, using direct wallet API:', error.message)
  }
  */
  return null // Use WalletWrapper
}

let wallet = null
let walletApi = null
let walletName = null

// Supported Cardano wallets (Eternl prioritized)
export const SUPPORTED_WALLETS = [
  { name: 'eternl', displayName: 'Eternl', icon: '🔶', priority: 1 },
  { name: 'nami', displayName: 'Nami', icon: '🔷', priority: 2 },
  { name: 'lace', displayName: 'Lace', icon: '🎴', priority: 3 },
  { name: 'flint', displayName: 'Flint', icon: '🔥', priority: 4 },
  { name: 'yoroi', displayName: 'Yoroi', icon: '💎', priority: 5 },
  { name: 'gero', displayName: 'Gero', icon: '🟢', priority: 6 },
  { name: 'nufi', displayName: 'NuFi', icon: '🔵', priority: 7 },
  { name: 'typhon', displayName: 'Typhon', icon: '🌊', priority: 8 }
]

// Check which wallets are installed
export const getAvailableWallets = () => {
  if (typeof window === 'undefined' || !window.cardano) {
    return []
  }

  const available = SUPPORTED_WALLETS
    .filter(w => window.cardano[w.name] && (window.cardano[w.name].enable || window.cardano[w.name].enable?.()))
    .sort((a, b) => (a.priority || 999) - (b.priority || 999))
  
  return available
}

// Check if Eternl wallet is available
export const isEternlWalletAvailable = () => {
  if (typeof window === 'undefined' || !window.cardano) {
    return false
  }
  return !!(window.cardano.eternl && (window.cardano.eternl.enable || window.cardano.eternl.enable?.()))
}

// Connect to a specific wallet
export const connectWallet = async (preferredWalletName = null) => {
  try {
    if (typeof window === 'undefined' || !window.cardano) {
      throw new Error('Cardano wallet extension not detected. Please install a Cardano wallet extension.')
    }

    let walletToConnect = preferredWalletName

    // If no preference, prioritize Eternl wallet, then try to find any available wallet
    if (!walletToConnect) {
      // First check for Eternl wallet
      if (isEternlWalletAvailable()) {
        walletToConnect = 'eternl'
      } else {
        const availableWallets = getAvailableWallets()
        if (availableWallets.length === 0) {
          throw new Error('No Cardano wallet found. Please install Eternl wallet extension or another supported wallet.')
        }
        walletToConnect = availableWallets[0].name
      }
    }

    // Check if wallet exists
    if (!window.cardano[walletToConnect]) {
      throw new Error(`${walletToConnect} wallet not found. Please install it.`)
    }

    // Enable wallet (Eternl wallet uses CIP-30 standard)
    try {
      walletApi = await window.cardano[walletToConnect].enable()
    } catch (error) {
      // Some wallets might have enable as a function
      if (typeof window.cardano[walletToConnect].enable === 'function') {
        walletApi = await window.cardano[walletToConnect].enable()
      } else {
        throw new Error(`Failed to enable ${walletToConnect} wallet: ${error.message}`)
      }
    }
    
    // Try to use MeshSDK, fallback to direct wallet API wrapper
    const WalletClass = await loadMeshWallet()
    if (WalletClass) {
      wallet = new WalletClass(walletApi)
    } else {
      // Fallback to direct wallet API wrapper (works without MeshSDK)
      wallet = new WalletWrapper(walletApi)
    }
    walletName = walletToConnect

    // Get wallet address
    const address = await wallet.getAddress()
    const networkId = await wallet.getNetworkId()

    // Store in localStorage
    localStorage.setItem('walletName', walletName)
    localStorage.setItem('walletAddress', address)
    localStorage.setItem('walletNetworkId', networkId.toString())

    // Listen for wallet state changes
    if (window.cardano[walletToConnect].onAccountChange) {
      window.cardano[walletToConnect].onAccountChange(() => {
        handleAccountChange()
      })
    }

    return {
      success: true,
      wallet: walletName,
      address,
      networkId
    }
  } catch (error) {
    console.error('Wallet connection error:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

// Handle account change (user switches account in wallet)
const handleAccountChange = async () => {
  try {
    if (wallet) {
      const newAddress = await wallet.getAddress()
      localStorage.setItem('walletAddress', newAddress)
      // Trigger custom event for components to update
      window.dispatchEvent(new CustomEvent('walletAccountChanged', { detail: { address: newAddress } }))
    }
  } catch (error) {
    console.error('Error handling account change:', error)
  }
}

// Disconnect wallet
export const disconnectWallet = () => {
  wallet = null
  walletApi = null
  walletName = null
  localStorage.removeItem('walletName')
  localStorage.removeItem('walletAddress')
  localStorage.removeItem('walletNetworkId')
  
  // Trigger custom event
  window.dispatchEvent(new CustomEvent('walletDisconnected'))
}

// Get current wallet address
export const getWalletAddress = async () => {
  // Try to get from active wallet instance first
  if (wallet) {
    try {
      return await wallet.getAddress()
    } catch (error) {
      console.error('Error getting wallet address from active wallet:', error)
      // Fall through to localStorage check
    }
  }
  
  // Check localStorage for saved address
  const savedAddress = localStorage.getItem('walletAddress')
  if (savedAddress) {
    // Try to reconnect if we have a saved wallet
    try {
      await reconnectWallet()
      if (wallet) {
        return await wallet.getAddress()
      }
    } catch (error) {
      console.error('Error reconnecting wallet:', error)
    }
    // Return saved address even if reconnect fails
    return savedAddress
  }
  
  throw new Error('Wallet not connected. Please connect your wallet first.')
}

// Get wallet balance
export const getWalletBalance = async () => {
  if (!wallet) {
    throw new Error('Wallet not connected')
  }

  try {
    const balance = await wallet.getBalance()
    return balance
  } catch (error) {
    console.error('Error getting wallet balance:', error)
    throw error
  }
}

// Get ADA balance - PRIORITY: Blockfrost API (most reliable) -> Wallet UTXOs (fallback)
export const getADABalance = async () => {
  // Ensure wallet is connected
  let address = null
  
  if (!wallet) {
    const savedAddress = localStorage.getItem('walletAddress')
    if (savedAddress) {
      try {
        await reconnectWallet()
        address = savedAddress
      } catch (error) {
        console.error('Error reconnecting wallet for balance:', error)
        throw new Error('Wallet not connected. Please reconnect your wallet.')
      }
    } else {
      throw new Error('Wallet not connected. Please connect your wallet first.')
    }
  }
  
  // Get wallet address
  try {
    address = await getWalletAddress()
    if (!address) {
      throw new Error('Could not get wallet address')
    }
  } catch (error) {
    console.error('Error getting wallet address:', error)
    throw new Error('Wallet not connected. Please connect your wallet first.')
  }
  
  console.log('\n🔍 ========================================')
  console.log('🔍 FETCHING WALLET BALANCE')
  console.log('🔍 ========================================')
  console.log(`📍 Wallet address: ${address.substring(0, 20)}...${address.slice(-10)}`)
  
  // PRIORITY 1: Try Blockfrost API (most reliable)
  const blockfrostKey = import.meta.env.VITE_BLOCKFROST_PROJECT_ID
  const configuredNetwork = import.meta.env.VITE_BLOCKFROST_NETWORK || 'preprod'
  
  if (blockfrostKey) {
    console.log(`\n🔍 PRIORITY 1: Fetching balance from Blockfrost API (${configuredNetwork})...`)
    
    try {
      // Try Blockfrost with configured network
      const networksToTry = [configuredNetwork, 'preprod', 'testnet', 'preview']
      
      for (const network of networksToTry) {
        try {
          const url = `https://cardano-${network}.blockfrost.io/api/v0/addresses/${address}`
          console.log(`📡 Trying Blockfrost API (${network})...`)
          
          const response = await fetch(url, {
            headers: {
              'project_id': blockfrostKey
            }
          })
          
          if (response.ok) {
            const data = await response.json()
            console.log(`✅ Blockfrost API response received (${network})`)
            
            // Parse lovelace from response
            let totalLovelace = 0
            
            if (data.amount && Array.isArray(data.amount)) {
              for (const asset of data.amount) {
                if (!asset) continue
                
                // Lovelace has unit as empty string or 'lovelace'
                const isLovelace = !asset.unit || asset.unit === '' || asset.unit === 'lovelace'
                
                if (isLovelace) {
                  const qty = asset.quantity || asset.value || '0'
                  // Handle large numbers as strings (BigInt compatible)
                  const lovelace = typeof qty === 'string' 
                    ? (qty.includes('e') || qty.length > 15 ? parseFloat(qty) : parseInt(qty, 10))
                    : (typeof qty === 'number' ? qty : parseInt(qty || 0, 10))
                  
                  if (!isNaN(lovelace) && lovelace > 0) {
                    totalLovelace += lovelace
                  }
                }
              }
            }
            
            if (totalLovelace > 0) {
              const adaBalance = totalLovelace / 1000000
              console.log(`✅ SUCCESS! Blockfrost balance: ${totalLovelace.toLocaleString()} lovelace = ${adaBalance.toFixed(6)} t₳`)
              console.log(`🌐 Network: ${network}`)
              console.log('🔍 ========================================\n')
              return adaBalance
            }
          } else {
            const errorText = await response.text()
            console.log(`⚠️ Blockfrost ${network} failed (${response.status}): ${errorText.substring(0, 100)}`)
          }
        } catch (networkError) {
          console.log(`⚠️ Blockfrost ${network} network error:`, networkError.message)
          continue
        }
      }
    } catch (blockfrostError) {
      console.error('❌ Blockfrost API error:', blockfrostError.message)
    }
  } else {
    console.warn('⚠️ Blockfrost API key not configured, skipping Blockfrost fetch')
  }
  
  // PRIORITY 2: Fallback to wallet UTXO parsing
  console.log('\n🔍 PRIORITY 2: Falling back to wallet UTXO parsing...')
  
  if (!wallet) {
    console.error('❌ Wallet not connected for UTXO fallback')
    return 0
  }
  
  try {
    const balance = await getWalletBalance()
    const adaBalance = balance / 1000000
    console.log(`💰 Wallet UTXO balance: ${balance} lovelace = ${adaBalance.toFixed(6)} t₳`)
    
    if (adaBalance > 0) {
      console.log(`✅ SUCCESS! Wallet UTXO balance: ${adaBalance.toFixed(6)} t₳`)
      console.log('🔍 ========================================\n')
      return adaBalance
    }
  } catch (error) {
    console.error('❌ Wallet UTXO parsing error:', error.message)
  }
  
  // If all methods fail
  console.error('\n❌ ALL BALANCE FETCHING METHODS FAILED!')
  console.error('========================================')
  console.error('Please check:')
  console.error('  1. Wallet is connected')
  console.error('  2. Wallet has testnet ADA (t₳)')
  console.error('  3. Wallet is on the correct network (testnet/preprod)')
  console.error('  4. Blockfrost API key is configured (if available)')
  console.error('========================================\n')
  
  return 0
}

// Check if wallet is connected
export const isWalletConnected = () => {
  return !!(wallet && localStorage.getItem('walletAddress'))
}

// Get connected wallet instance
export const getConnectedWallet = () => {
  return wallet
}

// Get connected wallet name
export const getConnectedWalletName = () => {
  return walletName || localStorage.getItem('walletName')
}

// Sign transaction (for NFT minting, purchases, etc.)
export const signTransaction = async (tx) => {
  if (!wallet) {
    throw new Error('Wallet not connected')
  }

  try {
    const signedTx = await wallet.signTx(tx)
    return signedTx
  } catch (error) {
    console.error('Error signing transaction:', error)
    throw error
  }
}

// Sign data (for authentication, etc.)
export const signData = async (address, payload) => {
  if (!wallet) {
    throw new Error('Wallet not connected')
  }

  try {
    const signature = await wallet.signData(address, payload)
    return signature
  } catch (error) {
    console.error('Error signing data:', error)
    throw error
  }
}

// Submit transaction to blockchain
export const submitTransaction = async (tx) => {
  if (!wallet) {
    throw new Error('Wallet not connected')
  }

  try {
    const txHash = await wallet.submitTx(tx)
    return txHash
  } catch (error) {
    console.error('Error submitting transaction:', error)
    throw error
  }
}

// Reconnect wallet (useful after page refresh)
export const reconnectWallet = async () => {
  const savedWalletName = localStorage.getItem('walletName')
  if (savedWalletName && window.cardano && window.cardano[savedWalletName]) {
    return await connectWallet(savedWalletName)
  }
  return { success: false, error: 'No saved wallet found' }
}

// Get wallet info
export const getWalletInfo = async () => {
  const address = await getWalletAddress()
  const name = getConnectedWalletName()
  const networkId = localStorage.getItem('walletNetworkId')
  
  if (!address) {
    return null
  }

  let balance = 0
  try {
    balance = await getADABalance()
  } catch (error) {
    console.error('Error fetching balance:', error)
  }

  return {
    name,
    address,
    networkId: networkId ? parseInt(networkId) : null,
    balance,
    connected: isWalletConnected()
  }
}
