# 🚀 Exit Mock Mode - Enable Full Functionality

This guide will help you set up **real services** instead of mock mode.

## What Needs to Be Configured

1. ✅ **MongoDB** - For database storage (users, inventory, listings, trades)
2. ✅ **Redis** - For job queues (trade confirmations)
3. ✅ **Blockfrost API** - For real Cardano blockchain interactions

---

## Step 1: Install & Start MongoDB

### Option A: MongoDB Local Installation

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. MongoDB should start automatically as a Windows service
4. Verify it's running:
   ```powershell
   mongosh --eval "db.version()"
   ```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
mongosh --eval "db.version()"
```

**Linux:**
```bash
sudo apt update
sudo apt install mongodb
sudo systemctl start mongod
sudo systemctl enable mongod
mongosh --eval "db.version()"
```

### Option B: MongoDB Atlas (Cloud - Free Tier) - RECOMMENDED

1. **Sign up:** https://www.mongodb.com/cloud/atlas/register
2. **Create a free cluster** (M0 - Free tier)
3. **Create a database user:**
   - Username: `cardaskins`
   - Password: (choose a secure password)
4. **Whitelist IP:** Add `0.0.0.0/0` to allow all IPs (for development)
5. **Get connection string:**
   - Click "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/cardaskins`)
6. **Update `backend/.env`:**
   ```env
   MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/cardaskins?retryWrites=true&w=majority
   ```

---

## Step 2: Install & Start Redis

### Option A: Docker (Easiest)

```powershell
docker run -d -p 6379:6379 --name redis redis:latest
```

**Verify Redis is running:**
```powershell
docker ps | findstr redis
```

### Option B: Redis Local Installation

**Windows:**
1. Download: https://github.com/microsoftarchive/redis/releases
   - Or use WSL: `wsl sudo apt install redis-server`
2. Start Redis:
   ```powershell
   redis-server
   ```

**Mac:**
```bash
brew install redis
brew services start redis
redis-cli ping
```

**Linux:**
```bash
sudo apt install redis-server
sudo systemctl start redis
sudo systemctl enable redis
redis-cli ping
```

### Option C: Redis Cloud (Free Tier)

1. **Sign up:** https://redis.com/try-free/
2. **Create a free database**
3. **Get connection details** from dashboard
4. **Update `backend/.env`:**
   ```env
   REDIS_HOST=your-redis-host.redislabs.com
   REDIS_PORT=12345
   REDIS_PASSWORD=your_password
   ```

---

## Step 3: Get Blockfrost API Key

1. **Sign up:** https://blockfrost.io/
2. **Create a project:**
   - Go to Dashboard
   - Click "Add Project"
   - Choose network: **Testnet** (for development)
   - Copy your **Project ID**
3. **Update environment files:**

   **`backend/.env`:**
   ```env
   BLOCKFROST_PROJECT_ID=your_project_id_here
   BLOCKFROST_NETWORK=testnet
   ```

   **`frontend/.env`:**
   ```env
   VITE_BLOCKFROST_PROJECT_ID=your_project_id_here
   VITE_BLOCKFROST_NETWORK=testnet
   ```

---

## Step 4: Verify Services Are Running

### Check MongoDB:
```powershell
# Local MongoDB
mongosh --eval "db.version()"

# Should return: MongoDB version X.X.X
```

### Check Redis:
```powershell
# Docker Redis
docker ps | findstr redis

# Or test connection
redis-cli ping
# Should return: PONG
```

---

## Step 5: Update Configuration Files

After installing services, update your `.env` files:

### `backend/.env` - Update these lines:

```env
# MongoDB - Use your actual connection string
MONGODB_URI=mongodb://localhost:27017/cardaskins
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cardaskins

# Redis - Use your actual connection details
REDIS_HOST=localhost
REDIS_PORT=6379
# If using Redis Cloud, add:
# REDIS_PASSWORD=your_password

# Blockfrost - Add your project ID
BLOCKFROST_PROJECT_ID=your_project_id_here
BLOCKFROST_NETWORK=testnet
```

### `frontend/.env` - Update these lines:

```env
# Blockfrost - Add your project ID
VITE_BLOCKFROST_PROJECT_ID=your_project_id_here
VITE_BLOCKFROST_NETWORK=testnet
```

---

## Step 6: Restart Services

After updating `.env` files, restart all services:

```powershell
# Stop all running services (Ctrl+C in each terminal)

# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Mock Steam
cd mock-steam
npm run dev

# Terminal 3 - Frontend
cd frontend
npm run dev
```

---

## ✅ Verify Everything Works

### Backend Health Check:
```powershell
Invoke-WebRequest -Uri "http://localhost:3001/api/health"
```

**Expected output:** `{"success":true,"message":"CardaSkins API is running"}`

### Check MongoDB Connection:
Look for in backend console:
```
✅ MongoDB connected successfully
```

### Check Redis Connection:
Look for in backend console:
```
✅ Redis connected
```

### Check Blockfrost:
Look for in backend console:
- Should NOT see: `⚠️ Blockfrost API initialization skipped`

---

## 🎯 What You Get

### With MongoDB:
- ✅ User data persists across restarts
- ✅ Inventory items saved to database
- ✅ Marketplace listings stored
- ✅ Trade history recorded

### With Redis:
- ✅ Trade confirmation jobs work
- ✅ Background processing enabled
- ✅ Queue management functional

### With Blockfrost:
- ✅ Real Cardano blockchain interactions
- ✅ NFT minting on testnet (simulated but connected)
- ✅ Transaction verification

---

## 🆘 Troubleshooting

### MongoDB Connection Failed?

**Check:**
1. Is MongoDB running? (`mongosh --eval "db.version()"`)
2. Windows: Check Services → MongoDB should be running
3. Connection string correct in `backend/.env`?
4. MongoDB Atlas: Check IP whitelist includes your IP

### Redis Connection Failed?

**Check:**
1. Is Redis running? (`redis-cli ping` or `docker ps | findstr redis`)
2. Port 6379 available?
3. Connection details correct in `backend/.env`?

### Blockfrost API Not Working?

**Check:**
1. Project ID correct in both `.env` files?
2. Network set to `testnet`?
3. API key active in Blockfrost dashboard?

---

## 📝 Quick Setup Script

I'll create an interactive setup script to help configure everything. Run:

```powershell
.\setup-production.ps1
```

This will guide you through:
1. MongoDB setup
2. Redis setup
3. Blockfrost API configuration
4. Environment file updates

---

## 🎉 You're Done!

Once MongoDB and Redis are running, and Blockfrost is configured, your project will work with **full functionality** instead of mock mode!

