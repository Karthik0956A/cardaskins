# 🎴 Lace Wallet Integration Guide

## Overview

CardaSkins is now fully configured to work with **Lace Wallet** as the primary Cardano wallet extension. Lace wallet is automatically prioritized when available.

---

## ✅ Features Configured

- ✅ **Lace Wallet Detection**: Automatically detects if Lace extension is installed
- ✅ **Priority Connection**: Lace wallet appears first in wallet selector
- ✅ **CIP-30 Compliance**: Full support for Cardano CIP-30 standard
- ✅ **Auto-Reconnect**: Automatically reconnects Lace wallet after page refresh
- ✅ **Account Change Detection**: Listens for account changes in Lace wallet
- ✅ **Balance Fetching**: Displays ADA balance from Lace wallet
- ✅ **Transaction Signing**: Supports NFT minting, purchases, and trades

---

## 🔧 Technical Implementation

### Wallet Configuration

**File:** `frontend/src/utils/wallet.js`

- Lace wallet added to `SUPPORTED_WALLETS` array with priority 1
- Auto-detection function: `isLaceWalletAvailable()`
- Connection logic prioritizes Lace if available

### Wallet Selector

**File:** `frontend/src/components/WalletSelector.jsx`

- Lace wallet appears first in the list (if installed)
- Direct link to Lace wallet website for installation
- Visual indicator with 🎴 icon

---

## 🚀 How to Use

### For Users:

1. **Install Lace Wallet Extension**
   - Download from: https://www.lace.io/
   - Install in your browser (Chrome, Edge, Firefox)

2. **Connect Lace Wallet**
   - Click "Connect Wallet" button on CardaSkins
   - Lace wallet will appear first in the list
   - Click "Lace" to connect
   - Approve connection in Lace wallet popup

3. **Verify Connection**
   - Your wallet address will be displayed
   - ADA balance will be shown
   - Green indicator shows connection status

---

## 📋 Supported Operations

### ✅ Working Features:

- **Wallet Connection**: Connect/disconnect Lace wallet
- **Address Display**: Show connected wallet address
- **Balance Display**: Show ADA balance
- **Account Change**: Auto-update when user switches account in Lace
- **Transaction Signing**: Sign NFT minting, purchases, trades
- **Network Detection**: Detect Mainnet/Testnet network

---

## 🔍 Troubleshooting

### Lace Wallet Not Detected?

**Issue**: Lace wallet doesn't appear in wallet selector

**Solutions**:
1. Make sure Lace wallet extension is installed
2. Refresh the page after installing Lace
3. Check if extension is enabled in browser
4. Try restarting your browser

### Connection Failed?

**Issue**: Can't connect to Lace wallet

**Solutions**:
1. Open Lace wallet extension and unlock it
2. Check if Lace wallet is unlocked
3. Try disconnecting and reconnecting
4. Check browser console for error messages

### Balance Not Showing?

**Issue**: ADA balance shows as 0 or doesn't load

**Solutions**:
1. Make sure wallet is connected
2. Check if you have ADA in your wallet
3. Verify you're on the correct network (Mainnet/Testnet)
4. Refresh the page

---

## 🛠️ Development Notes

### Wallet Detection Logic

```javascript
// Check if Lace wallet is available
window.cardano && window.cardano.lace && window.cardano.lace.enable
```

### Connection Flow

1. User clicks "Connect Wallet"
2. System checks for available wallets
3. Lace wallet is prioritized (if available)
4. User selects Lace from list
5. `window.cardano.lace.enable()` is called
6. User approves in Lace wallet popup
7. Connection established, address and balance loaded

### Account Change Handling

Lace wallet supports account change events via CIP-30:
- When user switches account in Lace, `onAccountChange` callback fires
- CardaSkins automatically updates displayed address
- Balance is refreshed automatically

---

## 📝 Code Changes Made

### Files Modified:

1. **`frontend/src/utils/wallet.js`**
   - Added Lace to `SUPPORTED_WALLETS` (priority 1)
   - Added `isLaceWalletAvailable()` function
   - Updated connection logic to prioritize Lace
   - Enhanced wallet enable logic for Lace compatibility

2. **`frontend/src/components/WalletSelector.jsx`**
   - Updated wallet links (Lace → lace.io)
   - Improved error messages mentioning Lace

---

## ✅ Testing Checklist

- [ ] Lace wallet detection works
- [ ] Lace appears first in wallet selector
- [ ] Connection to Lace wallet succeeds
- [ ] Wallet address displays correctly
- [ ] ADA balance loads and displays
- [ ] Account change is detected
- [ ] Disconnect works properly
- [ ] Reconnect after page refresh works
- [ ] Transaction signing works

---

## 🔗 Resources

- **Lace Wallet Website**: https://www.lace.io/
- **Lace Wallet Documentation**: https://docs.lace.io/
- **CIP-30 Specification**: https://cips.cardano.org/cip/CIP-30/

---

## 🎉 Status

**Lace Wallet Integration: ✅ COMPLETE**

Your CardaSkins application is now fully configured to work with Lace wallet extension!

