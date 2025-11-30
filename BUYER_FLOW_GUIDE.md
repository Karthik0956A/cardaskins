# 🛒 Complete Buyer Flow Guide

## Overview

CardaSkins is now focused on the **buyer experience**. Users can browse demo listings in the marketplace, purchase skins using ADA, and receive minted NFTs in their inventory.

## Complete Flow

### 1. **Browse Marketplace** (`/marketplace`)
   - View all active listings from database
   - Filter by Hydra Mode, Private Mode
   - Click on any listing to view details

### 2. **View Listing Details** (`/listing/:listingId`)
   - See full item details (image, name, price, wear, float)
   - Click "Buy Now" button

### 3. **Payment Page Opens**
   - **Order Summary**: Shows item details and price
   - **Payment Breakdown**:
     - Item Price: X ADA
     - Network Fee: ~0.17 ADA
     - **Total: X + 0.17 ADA**
   - **Wallet Information**:
     - Connected wallet address
     - Available ADA balance
     - Balance validation
   - **Payment Method**: Cardano (ADA)
   - Click "Pay X ADA" button

### 4. **Payment Processing**
   - Shows "Processing Payment" screen
   - Simulates wallet confirmation
   - Backend processes purchase

### 5. **Purchase Completion**
   - **Backend Actions**:
     1. Validates listing exists and is active
     2. Gets original item details from seller's inventory
     3. Mints NFT for buyer's wallet address
     4. Creates new inventory item for buyer
     5. Marks listing as "sold"
     6. Creates trade record
     7. Returns NFT details

   - **Frontend Actions**:
     - Shows success screen
     - Displays transaction hash
     - "View in Inventory" button

### 6. **NFT in Inventory**
   - Buyer's purchased item appears in `/inventory` page
   - Shows as minted NFT
   - Can be viewed/managed like any inventory item

## Setup Instructions

### 1. Seed Demo Listings

Run the seed script to populate the marketplace with demo listings:

```bash
cd backend
npm run seed
```

This will create:
- 3 demo seller accounts
- 5 demo inventory items
- 5 demo listings in marketplace

### 2. Start Services

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev

# Terminal 3: Mock Steam (optional, for login)
cd mock-steam
npm run dev
```

### 3. User Journey

1. **Login**: Go to `/login` and login with Steam (mock)
2. **Connect Wallet**: Click "Connect Wallet" in navbar, connect Lace wallet
3. **Browse**: Go to `/marketplace` to see demo listings
4. **Buy**: Click on any listing → Click "Buy Now" → Complete payment
5. **Inventory**: Go to `/inventory` to see your purchased NFT

## API Endpoints Used

### GET `/api/trade/marketplace`
- Returns all active listings with item details
- Used by Marketplace page

### GET `/api/nft/listing/:listingId`
- Returns single listing details
- Used by Listing detail page

### POST `/api/nft/buy/:listingId`
**Request Body:**
```json
{
  "walletAddress": "addr1...",
  "buyerSteamId": "steam_id_123"
}
```

**Response:**
```json
{
  "success": true,
  "trade": {
    "tradeId": "trade_...",
    "status": "completed",
    "txHash": "tx_hash_..."
  },
  "nft": {
    "policyId": "policy_...",
    "assetId": "asset_...",
    "txHash": "tx_hash_..."
  },
  "item": {
    "itemId": "bought_item_...",
    "name": "AK-47 | Redline",
    "image": "..."
  },
  "message": "Purchase successful! NFT minted and added to your inventory."
}
```

## Database Changes

### When Purchase is Made:

1. **Listing** → Status changed to `'sold'`
2. **Trade** → New trade record created
3. **Inventory** → New item added for buyer with `steamId: buyerSteamId`
4. **NFT** → Minted (mock) with buyer's wallet address

## Payment Page Features

- ✅ Professional design (like Stripe/PayPal)
- ✅ Order summary with item details
- ✅ Price breakdown (item + fees)
- ✅ Wallet balance check
- ✅ Insufficient funds warning
- ✅ Payment processing animation
- ✅ Success confirmation
- ✅ Transaction hash display
- ✅ Redirect to inventory

## Demo Listings

After running `npm run seed`, you'll have:

1. **AK-47 | Redline** - 150 ADA
2. **AWP | Dragon Lore** - 8500 ADA (Hydra Mode)
3. **★ Karambit | Fade** - 3200 ADA
4. **M4A4 | Howl** - 450 ADA
5. **Glock-18 | Fade** - 75 ADA (Hydra Mode)

All listings are active and ready to purchase!

## Notes

- Payment is simulated (no real ADA transferred)
- NFT minting is mocked (no real blockchain transaction)
- All data is stored in MongoDB
- Inventory syncs automatically after purchase
- Marketplace shows only active listings

---

**Ready to test!** Run the seed script and start buying! 🚀

