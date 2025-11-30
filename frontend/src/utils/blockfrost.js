// Lazy load Blockfrost to avoid WASM issues
let blockfrostInstance = null

const getBlockfrost = async () => {
  if (!blockfrostInstance) {
    const { Blockfrost } = await import('@meshsdk/core')
    const BLOCKFROST_API_KEY = import.meta.env.VITE_BLOCKFROST_PROJECT_ID
    const NETWORK = import.meta.env.VITE_BLOCKFROST_NETWORK || 'preprod'
    
    // Support mainnet, testnet, preprod, preview
    const supportedNetworks = ['mainnet', 'testnet', 'preprod', 'preview']
    const network = supportedNetworks.includes(NETWORK) ? NETWORK : 'preprod'
    
    blockfrostInstance = new Blockfrost({
      projectId: BLOCKFROST_API_KEY || 'preprod-project-id',
      network: network
    })
  }
  return blockfrostInstance
}

// Export a synchronous version for backwards compatibility
export const blockfrost = {
  txs: async (txHash) => {
    const bf = await getBlockfrost()
    return bf.txs(txHash)
  },
  addresses: async (address) => {
    const bf = await getBlockfrost()
    return bf.addresses(address)
  }
}

export const getTransactionStatus = async (txHash) => {
  try {
    const tx = await blockfrost.txs(txHash)
    return {
      success: true,
      status: tx.block ? 'confirmed' : 'pending',
      block: tx.block,
      slot: tx.slot
    }
  } catch (error) {
    console.error('Error fetching transaction:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

export const getAddressBalance = async (address) => {
  try {
    const bf = await getBlockfrost()
    const balance = await bf.addresses(address)
    return {
      success: true,
      balance: balance.amount || []
    }
  } catch (error) {
    console.error('Error fetching balance:', error)
    return {
      success: false,
      error: error.message
    }
  }
}
