# 💰 Fake Wallet & Blockchain Explorer Guide

## Overview

CardaSkins now uses a **fake wallet system** that provides a demo wallet with sufficient ADA balance for testing purchases, and a comprehensive **Blockchain Explorer** that tracks all transactions and shows detailed Hydra information.

## Fake Wallet System

### Features
- **Fake Wallet Address**: Always available (no real wallet extension needed)
- **High Balance**: 50,000 ADA (enough to buy any item in marketplace)
- **Auto-Initialization**: Automatically created on app load
- **Balance Tracking**: Updates after each purchase
- **Transaction History**: All purchases saved automatically

### How It Works

1. **Auto-Initialization**:
   - Fake wallet is created when app loads
   - Stored in localStorage
   - Always shows as "connected"

2. **Balance Management**:
   - Starts with 50,000 ADA
   - Deducts purchase amount after successful payment
   - Refunds if payment fails

3. **Transaction Tracking**:
   - Every purchase creates a transaction record
   - Stored in localStorage
   - Displayed in Blockchain Explorer

## Blockchain Explorer

### Features

#### 1. **Transaction List View**
- Shows all transactions (Hydra and Regular)
- Filter buttons: All / Hydra / Regular
- Transaction cards with:
  - Transaction hash
  - Item name
  - Amount
  - Status
  - Timestamp
  - Hydra badge (if applicable)

#### 2. **Detailed Transaction Modal**
- Click any transaction to see full details
- Three tabs:
  - **Overview**: Basic transaction info
  - **Hydra Details**: Detailed Hydra information (for Hydra transactions)
  - **Raw Data**: JSON view

#### 3. **Hydra Transaction Details**
For Hydra transactions, you'll see:

**Key Metrics:**
- Hydra Head ID
- Latency (in milliseconds)
- Settlement Time (Instant)
- Head State (Active)
- Participants count
- Throughput (1000 TPS)

**Performance Comparison:**
- Side-by-side comparison: Hydra vs Regular
- Speed improvement (e.g., 100x faster)
- Time saved calculation
- Fee comparison

**How Hydra Accelerated:**
1. **Off-Chain Execution**: Processed within Hydra Head
2. **Sub-Second Confirmation**: Completed in milliseconds
3. **Reduced Fees**: Lower network fees
4. **High Throughput**: 100x higher than mainnet
5. **Finality & Security**: Full Cardano security with instant confirmation

**Transaction Flow:**
1. Hydra Head Opened (Instant)
2. Trade Executed Off-Chain (X ms)
3. Periodic Settlement (Pending)

**Technical Details:**
- State Channel Type: Hydra Head (Multi-Party)
- Head Participants
- Off-Chain Transactions count
- Mainnet Settlement status

## Usage

### Buying Items

1. **Browse Marketplace** → See demo listings
2. **Click Listing** → View details
3. **Click "Buy Now"** → Payment page opens
4. **Review & Pay** → Shows fake wallet balance (50,000 ADA)
5. **Complete Payment** → Transaction created and tracked
6. **View in Explorer** → Go to `/explorer` to see transaction

### Viewing Transactions

1. Go to **Blockchain Explorer** (`/explorer`)
2. See all transactions in list
3. Click any transaction for detailed view
4. Filter by type (All / Hydra / Regular)
5. View stats: Total transactions, Hydra transactions, Avg latency, Total volume

## Transaction Data Structure

Each transaction includes:

```javascript
{
  txHash: "0x...",
  type: "hydra" | "regular",
  from: "addr1...",
  to: "addr1...",
  amount: 8500,
  fee: 0.12,
  timestamp: 1234567890,
  status: "confirmed",
  blockHeight: 12345678,
  confirmations: 1,
  itemName: "AWP | Dragon Lore",
  
  // Hydra-specific fields
  hydraHead: "HEAD-42",
  latency: 387, // milliseconds
  settlementTime: "Instant",
  hydraDetails: {
    headState: "Active",
    participants: 2,
    offChainTxs: 1,
    onChainSettlement: "Pending",
    throughput: "1000 TPS"
  }
}
```

## Benefits of Fake Wallet

✅ **No Wallet Extension Required**: Works immediately without installing any wallet  
✅ **Sufficient Balance**: 50,000 ADA covers all marketplace items  
✅ **Easy Testing**: Test purchase flow without real funds  
✅ **Transaction Tracking**: All purchases tracked automatically  
✅ **Demo-Ready**: Perfect for demonstrations

## Benefits of Blockchain Explorer

✅ **Transparency**: See all your transactions  
✅ **Hydra Insights**: Understand how Hydra improves transactions  
✅ **Performance Metrics**: Compare Hydra vs Regular transactions  
✅ **Detailed Analysis**: Deep dive into transaction mechanics  
✅ **Beautiful UI**: Professional explorer interface

---

**Ready to explore!** Go to `/explorer` to see all transactions and detailed Hydra information! 🚀

