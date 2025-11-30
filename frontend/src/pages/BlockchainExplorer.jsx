import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Loader from '../components/Loader'

const BlockchainExplorer = () => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTx, setSelectedTx] = useState(null)
  const [filter, setFilter] = useState('all') // all, hydra, regular

  useEffect(() => {
    try {
      loadTransactions()
      // Refresh transactions every 5 seconds
      const interval = setInterval(() => {
        try {
          loadTransactions()
        } catch (error) {
          console.error('Error refreshing transactions:', error)
        }
      }, 5000)
      return () => clearInterval(interval)
    } catch (error) {
      console.error('Error setting up transaction loader:', error)
      setLoading(false)
    }
  }, [])

  const loadTransactions = async () => {
    setLoading(true)
    try {
      // TODO: Load real transactions from backend/blockchain API
      // For now, show demo transactions
      const mockTransactions = [
          {
            txHash: '0x7a3f8b2e4c1d9f6a8b5e3c2d1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2',
            type: 'hydra',
            from: 'addr1qx2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v0',
            to: 'addr1qyfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v1',
            amount: 8500,
            fee: 0.12,
            timestamp: Date.now() - 300000,
            status: 'confirmed',
            blockHeight: 12345678,
            confirmations: 1,
            hydraHead: 'HEAD-42',
            latency: 387,
            itemName: 'AWP | Dragon Lore (Factory New)',
            settlementTime: 'Instant',
            hydraDetails: {
              headState: 'Active',
              participants: 2,
              offChainTxs: 1,
              onChainSettlement: 'Pending',
              throughput: '1000 TPS'
            }
          },
          {
            txHash: '0x8b4f9c3d5e2a0g7b9c6d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3',
            type: 'regular',
            from: 'addr1qyfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v0',
            to: 'addr1qzfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v2',
            amount: 3200,
            fee: 0.17,
            timestamp: Date.now() - 1800000,
            status: 'confirmed',
            blockHeight: 12345677,
            confirmations: 12,
            itemName: '★ Karambit | Fade (Factory New)',
            settlementTime: '30 seconds'
          },
          {
            txHash: '0x9c5f0d4e6f3b1h8c0d7e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b',
            type: 'hydra',
            from: 'addr1qzfzv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v3',
            to: 'addr1q0fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v4',
            amount: 75,
            fee: 0.08,
            timestamp: Date.now() - 120000,
            status: 'confirmed',
            blockHeight: 12345679,
            confirmations: 1,
            hydraHead: 'HEAD-15',
            latency: 312,
            itemName: 'Glock-18 | Fade (Field-Tested)',
            settlementTime: 'Instant',
            hydraDetails: {
              headState: 'Active',
              participants: 2,
              offChainTxs: 1,
              onChainSettlement: 'Pending',
              throughput: '1000 TPS'
            }
          }
        ]
        setTransactions(mockTransactions)
    } catch (error) {
      console.error('Failed to load transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    
    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    return date.toLocaleDateString()
  }

  const shortenHash = (hash) => {
    return `${hash.slice(0, 10)}...${hash.slice(-10)}`
  }

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : filter === 'hydra' 
      ? transactions.filter(tx => tx.type === 'hydra')
      : transactions.filter(tx => tx.type === 'regular')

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
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gold mb-4">Blockchain Explorer</h1>
        <p className="text-grey-light font-semibold">
          Track all transactions on Cardano and see how Hydra accelerates trades
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-unity p-6"
        >
          <div className="text-3xl font-bold text-gold mb-2">{transactions.length}</div>
          <div className="text-grey-light text-sm font-semibold">Total Transactions</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-unity p-6"
        >
          <div className="text-3xl font-bold text-green-400 mb-2">
            {transactions.filter(tx => tx.type === 'hydra').length}
          </div>
          <div className="text-grey-light text-sm font-semibold">Hydra Transactions</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card-unity p-6"
        >
          <div className="text-3xl font-bold text-gold mb-2">
            {transactions.filter(tx => tx.type === 'hydra').reduce((sum, tx) => sum + tx.latency, 0) / transactions.filter(tx => tx.type === 'hydra').length || 0}ms
          </div>
          <div className="text-grey-light text-sm font-semibold">Avg Hydra Latency</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card-unity p-6"
        >
          <div className="text-3xl font-bold text-gold mb-2">
            {transactions.reduce((sum, tx) => sum + tx.amount, 0).toLocaleString()} t₳
          </div>
          <div className="text-grey-light text-sm font-semibold">Total Volume</div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-bold transition-colors ${
            filter === 'all' ? 'bg-gold text-black' : 'bg-grey-tint text-grey-light hover:bg-grey-tint50'
          }`}
        >
          All Transactions
        </button>
        <button
          onClick={() => setFilter('hydra')}
          className={`px-4 py-2 rounded-lg font-bold transition-colors ${
            filter === 'hydra' ? 'bg-green-500 text-white' : 'bg-grey-tint text-grey-light hover:bg-grey-tint50'
          }`}
        >
          ⚡ Hydra Transactions
        </button>
        <button
          onClick={() => setFilter('regular')}
          className={`px-4 py-2 rounded-lg font-bold transition-colors ${
            filter === 'regular' ? 'bg-unity-accent-blue text-white' : 'bg-grey-tint text-grey-light hover:bg-grey-tint50'
          }`}
        >
          Regular Transactions
        </button>
      </div>

      {/* Transaction List */}
      <div className="space-y-4">
        {filteredTransactions.map((tx, index) => (
          <motion.div
            key={tx.txHash}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-unity cursor-pointer hover:border-gold transition-all"
            onClick={() => setSelectedTx(tx)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {tx.type === 'hydra' && (
                      <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-xs font-bold">
                        ⚡ HYDRA
                      </span>
                    )}
                    <span className="text-gold font-mono text-sm">{shortenHash(tx.txHash)}</span>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      tx.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                  <div className="text-white font-bold mb-1">{tx.itemName}</div>
                  <div className="text-grey-light text-sm">{formatTimestamp(tx.timestamp)}</div>
                </div>
                <div className="text-right">
                  <div className="text-gold font-bold text-lg">{tx.amount} t₳</div>
                  {tx.type === 'hydra' && (
                    <div className="text-green-400 text-xs font-semibold">{tx.latency}ms</div>
                  )}
                </div>
              </div>
              
              {tx.type === 'hydra' && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mt-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-grey-light font-semibold mb-1">Hydra Head</div>
                      <div className="text-gold font-mono font-bold">{tx.hydraHead}</div>
                    </div>
                    <div>
                      <div className="text-grey-light font-semibold mb-1">Latency</div>
                      <div className="text-green-400 font-bold">{tx.latency}ms</div>
                    </div>
                    <div>
                      <div className="text-grey-light font-semibold mb-1">Settlement</div>
                      <div className="text-green-400 font-bold">{tx.settlementTime}</div>
                    </div>
                    <div>
                      <div className="text-grey-light font-semibold mb-1">Throughput</div>
                      <div className="text-green-400 font-bold">{tx.hydraDetails?.throughput}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Transaction Detail Modal */}
      {selectedTx && (
        <TransactionDetailModal
          transaction={selectedTx}
          onClose={() => setSelectedTx(null)}
        />
      )}
    </div>
  )
}

const TransactionDetailModal = ({ transaction, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-card border border-grey-dark rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-grey-dark px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gold">Transaction Details</h2>
          <button
            onClick={onClose}
            className="text-grey-light hover:text-gold transition-colors text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-grey-dark">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 font-bold transition-colors ${
                activeTab === 'overview' ? 'text-gold border-b-2 border-gold' : 'text-grey-light hover:text-white'
              }`}
            >
              Overview
            </button>
            {transaction.type === 'hydra' && (
              <button
                onClick={() => setActiveTab('hydra')}
                className={`px-4 py-2 font-bold transition-colors ${
                  activeTab === 'hydra' ? 'text-green-400 border-b-2 border-green-400' : 'text-grey-light hover:text-white'
                }`}
              >
                Hydra Details
              </button>
            )}
            <button
              onClick={() => setActiveTab('raw')}
              className={`px-4 py-2 font-bold transition-colors ${
                activeTab === 'raw' ? 'text-gold border-b-2 border-gold' : 'text-grey-light hover:text-white'
              }`}
            >
              Raw Data
              </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-grey-light font-semibold mb-2">Transaction Hash</div>
                  <div className="text-gold font-mono text-sm break-all bg-grey-tint p-3 rounded">
                    {transaction.txHash}
                  </div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">Status</div>
                  <div className={`px-3 py-2 rounded font-bold inline-block ${
                    transaction.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {transaction.status.toUpperCase()}
                  </div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">From</div>
                  <div className="text-white font-mono text-sm break-all bg-grey-tint p-3 rounded">
                    {transaction.from}
                  </div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">To</div>
                  <div className="text-white font-mono text-sm break-all bg-grey-tint p-3 rounded">
                    {transaction.to}
                  </div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">Amount</div>
                  <div className="text-gold font-bold text-xl">{transaction.amount} t₳</div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">Network Fee</div>
                  <div className="text-white font-bold">{transaction.fee} t₳</div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">Block Height</div>
                  <div className="text-white font-bold">{transaction.blockHeight?.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-grey-light font-semibold mb-2">Confirmations</div>
                  <div className="text-white font-bold">{transaction.confirmations || 'N/A'}</div>
                </div>
              </div>
              <div>
                <div className="text-grey-light font-semibold mb-2">Item</div>
                <div className="text-white font-bold text-lg">{transaction.itemName}</div>
              </div>
            </div>
          )}

          {/* Hydra Details Tab */}
          {activeTab === 'hydra' && transaction.type === 'hydra' && (
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
                <h3 className="text-xl font-bold text-green-400 mb-4">⚡ Hydra Fast Settlement Details</h3>
                
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="text-grey-light font-semibold mb-2">Hydra Head ID</div>
                    <div className="text-gold font-mono font-bold">{transaction.hydraHead}</div>
                  </div>
                  <div>
                    <div className="text-grey-light font-semibold mb-2">Latency</div>
                    <div className="text-green-400 font-bold text-2xl">{transaction.latency}ms</div>
                  </div>
                  <div>
                    <div className="text-grey-light font-semibold mb-2">Settlement Time</div>
                    <div className="text-green-400 font-bold">{transaction.settlementTime}</div>
                  </div>
                  <div>
                    <div className="text-grey-light font-semibold mb-2">Head State</div>
                    <div className="text-green-400 font-bold">{transaction.hydraDetails?.headState}</div>
                  </div>
                  <div>
                    <div className="text-grey-light font-semibold mb-2">Participants</div>
                    <div className="text-white font-bold">{transaction.hydraDetails?.participants}</div>
                  </div>
                  <div>
                    <div className="text-grey-light font-semibold mb-2">Throughput</div>
                    <div className="text-green-400 font-bold">{transaction.hydraDetails?.throughput}</div>
                  </div>
                </div>

                <div className="border-t border-green-500/30 pt-6">
                  <h4 className="text-gold font-bold mb-4">How Hydra Accelerated This Transaction</h4>
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3 p-3 bg-green-500/5 rounded-lg">
                      <span className="text-green-400 font-bold text-xl">✓</span>
                      <div className="flex-1">
                        <div className="font-bold text-white mb-1">1. Off-Chain Execution</div>
                        <div className="text-grey-light text-sm mb-2">Transaction processed within Hydra Head without waiting for mainnet block confirmation. The state channel allows instant peer-to-peer transactions.</div>
                        <div className="text-green-400 text-xs font-semibold">Impact: No waiting for block propagation (~20-60 seconds saved)</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-500/5 rounded-lg">
                      <span className="text-green-400 font-bold text-xl">✓</span>
                      <div className="flex-1">
                        <div className="font-bold text-white mb-1">2. Sub-Second Confirmation</div>
                        <div className="text-grey-light text-sm mb-2">Completed in <span className="text-green-400 font-bold">{transaction.latency}ms</span> vs typical <span className="text-red-400 font-bold">20-60 seconds</span> on mainnet. Hydra Head enables instant consensus.</div>
                        <div className="text-green-400 text-xs font-semibold">Speed Improvement: {Math.round((45000 / transaction.latency))}x faster than mainnet</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-500/5 rounded-lg">
                      <span className="text-green-400 font-bold text-xl">✓</span>
                      <div className="flex-1">
                        <div className="font-bold text-white mb-1">3. Reduced Fees</div>
                        <div className="text-grey-light text-sm mb-2">Network fee of <span className="text-green-400 font-bold">{transaction.fee} t₳</span> vs typical <span className="text-yellow-400 font-bold">0.17 t₳</span> on mainnet. Off-chain processing minimizes fee costs.</div>
                        <div className="text-green-400 text-xs font-semibold">Fee Reduction: {Math.round(((0.17 - transaction.fee) / 0.17) * 100)}% savings</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-500/5 rounded-lg">
                      <span className="text-green-400 font-bold text-xl">✓</span>
                      <div className="flex-1">
                        <div className="font-bold text-white mb-1">4. High Throughput</div>
                        <div className="text-grey-light text-sm mb-2">Processed at <span className="text-green-400 font-bold">{transaction.hydraDetails?.throughput}</span> within the Hydra Head. Mainnet processes ~10 TPS, Hydra Heads can handle thousands.</div>
                        <div className="text-green-400 text-xs font-semibold">Throughput Increase: 100x higher than mainnet capacity</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-500/5 rounded-lg">
                      <span className="text-green-400 font-bold text-xl">✓</span>
                      <div className="flex-1">
                        <div className="font-bold text-white mb-1">5. Finality & Security</div>
                        <div className="text-grey-light text-sm mb-2">While confirmed instantly in Hydra Head, final settlement on mainnet maintains Cardano's security guarantees. Best of both worlds: speed + security.</div>
                        <div className="text-green-400 text-xs font-semibold">Security: Full Cardano mainnet security with instant confirmation</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-green-500/30 pt-6 mt-6">
                  <h4 className="text-gold font-bold mb-4">⚡ Hydra vs Regular Transaction Comparison</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <div className="text-green-400 font-bold mb-2">⚡ Hydra Transaction</div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-grey-light">Confirmation Time:</span>
                          <span className="text-green-400 font-bold">{transaction.latency}ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-grey-light">Network Fee:</span>
                          <span className="text-green-400 font-bold">{transaction.fee} t₳</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-grey-light">Settlement:</span>
                          <span className="text-green-400 font-bold">Instant</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-grey-light">Throughput:</span>
                          <span className="text-green-400 font-bold">{transaction.hydraDetails?.throughput}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-grey-tint border border-grey-dark rounded-lg p-4">
                      <div className="text-grey-light font-bold mb-2">Regular Transaction</div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-grey-light">Confirmation Time:</span>
                          <span className="text-grey-light font-bold">20-60 seconds</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-grey-light">Network Fee:</span>
                          <span className="text-grey-light font-bold">0.17 t₳</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-grey-light">Settlement:</span>
                          <span className="text-grey-light font-bold">1-2 blocks</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-grey-light">Throughput:</span>
                          <span className="text-grey-light font-bold">~10 TPS</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gold/10 border border-gold/30 rounded-lg p-4 mb-6">
                    <div className="text-gold font-bold mb-2">💡 Performance Improvement</div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-grey-light mb-1">Speed Increase:</div>
                        <div className="text-gold font-bold">
                          {Math.round((45000 / transaction.latency))}x faster
                        </div>
                      </div>
                      <div>
                        <div className="text-grey-light mb-1">Time Saved:</div>
                        <div className="text-gold font-bold">
                          ~{Math.round((45000 - transaction.latency) / 1000)} seconds
                        </div>
                      </div>
                    </div>
                  </div>

                  <h4 className="text-gold font-bold mb-3">Transaction Flow</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                      <div className="flex-1">
                        <div className="font-bold text-white">Hydra Head Opened</div>
                        <div className="text-grey-light text-sm">State channel initialized with participants (Buyer & Seller)</div>
                      </div>
                      <div className="text-green-400 font-bold">Instant</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                      <div className="flex-1">
                        <div className="font-bold text-white">Trade Executed Off-Chain</div>
                        <div className="text-grey-light text-sm">NFT transfer and t₳ payment processed within Hydra Head (no mainnet wait)</div>
                      </div>
                      <div className="text-green-400 font-bold">{transaction.latency}ms</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                      <div className="flex-1">
                        <div className="font-bold text-white">Periodic Settlement</div>
                        <div className="text-grey-light text-sm">Final state will be committed to Cardano mainnet in next batch settlement</div>
                      </div>
                      <div className="text-yellow-400 font-bold">Pending</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                    <div className="text-blue-400 font-bold mb-2">📊 Technical Details</div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-grey-light mb-1">State Channel Type:</div>
                        <div className="text-white font-bold">Hydra Head (Multi-Party)</div>
                      </div>
                      <div>
                        <div className="text-grey-light mb-1">Head Participants:</div>
                        <div className="text-white font-bold">{transaction.hydraDetails?.participants} parties</div>
                      </div>
                      <div>
                        <div className="text-grey-light mb-1">Off-Chain Transactions:</div>
                        <div className="text-white font-bold">{transaction.hydraDetails?.offChainTxs} tx in this head</div>
                      </div>
                      <div>
                        <div className="text-grey-light mb-1">Mainnet Settlement:</div>
                        <div className="text-white font-bold">{transaction.hydraDetails?.onChainSettlement}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Raw Data Tab */}
          {activeTab === 'raw' && (
            <div>
              <div className="text-grey-light font-semibold mb-2">Transaction JSON</div>
              <pre className="bg-grey-tint p-4 rounded text-xs text-grey-light overflow-auto max-h-96">
                {JSON.stringify(transaction, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default BlockchainExplorer

