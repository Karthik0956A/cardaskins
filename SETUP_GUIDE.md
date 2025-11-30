# 🚀 Complete Setup Guide - CardaSkins

## What You Need to Manually Configure

This guide shows you **exactly** what to copy and paste to make the project work completely.

---

## ✅ Step 1: Create Backend Environment File

**Location:** `backend/.env`

**Create this file and paste the following content:**

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Mock Steam Service URL
MOCK_STEAM_URL=http://localhost:3002

# MongoDB Database
# Default: mongodb://localhost:27017/cardaskins
# For MongoDB Atlas (cloud): mongodb+srv://username:password@cluster.mongodb.net/cardaskins
MONGODB_URI=mongodb://localhost:27017/cardaskins

# Redis Configuration (for job queues)
REDIS_HOST=localhost
REDIS_PORT=6379

# Blockfrost API (Cardano Blockchain)
# Get free API key at: https://blockfrost.io/
# For now, leave empty to use mock mode
BLOCKFROST_PROJECT_ID=
BLOCKFROST_NETWORK=testnet

# JWT Secret (generate a random string)
# You can use: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_random_jwt_secret_key_change_this_in_production
```

---

## ✅ Step 2: Create Mock Steam Environment File

**Location:** `mock-steam/.env`

**Create this file and paste the following content:**

```env
# Mock Steam Service Configuration
PORT=3002
FRONTEND_URL=http://localhost:5173
```

---

## ✅ Step 3: Create Frontend Environment File

**Location:** `frontend/.env`

**Create this file and paste the following content:**

```env
# API Configuration
VITE_API_URL=http://localhost:3001/api
VITE_MOCK_STEAM_URL=http://localhost:3002

# Blockfrost API (Cardano Blockchain)
# Get free API key at: https://blockfrost.io/
# For now, leave empty to use mock mode
VITE_BLOCKFROST_PROJECT_ID=
VITE_BLOCKFROST_NETWORK=testnet
```

---

## ✅ Step 4: Install MongoDB (Required for Database Features)

### Option A: Local MongoDB Installation

1. **Download MongoDB Community Edition:**
   - Windows: https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: `sudo apt install mongodb`

2. **Start MongoDB:**
   - Windows: MongoDB should start automatically as a service
   - Mac/Linux: `mongod` or `sudo systemctl start mongod`

3. **Verify MongoDB is running:**
   ```bash
   # Check if MongoDB is listening on port 27017
   mongosh --eval "db.version()"
   ```

### Option B: MongoDB Atlas (Cloud - Free Tier)

1. **Sign up:** https://www.mongodb.com/cloud/atlas/register
2. **Create a free cluster**
3. **Get connection string** and update `MONGODB_URI` in `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cardaskins?retryWrites=true&w=majority
   ```

---

## ✅ Step 5: Install Redis (Required for Job Queues)

### Option A: Local Redis Installation

1. **Windows:**
   - Download: https://github.com/microsoftarchive/redis/releases
   - Or use WSL: `wsl sudo apt install redis-server`
   - Or use Docker: `docker run -d -p 6379:6379 redis`

2. **Mac:**
   ```bash
   brew install redis
   brew services start redis
   ```

3. **Linux:**
   ```bash
   sudo apt install redis-server
   sudo systemctl start redis
   ```

### Option B: Docker (Easiest)

```bash
docker run -d -p 6379:6379 --name redis redis:latest
```

### Option C: Redis Cloud (Free Tier)

1. **Sign up:** https://redis.com/try-free/
2. **Get connection details** and update in `backend/.env`:
   ```env
   REDIS_HOST=your-redis-host.redislabs.com
   REDIS_PORT=12345
   ```

---

## ✅ Step 6: Get Blockfrost API Key (Optional - for Real Blockchain Features)

**Currently, the project works in mock mode without this, but for real Cardano blockchain features:**

1. **Sign up:** https://blockfrost.io/
2. **Create a project** (free tier available)
3. **Copy your Project ID**
4. **Update `.env` files:**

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

## ✅ Step 7: Generate JWT Secret

**Run this command to generate a secure JWT secret:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Copy the output** and paste it into `backend/.env`:
```env
JWT_SECRET=paste_your_generated_secret_here
```

---

## 📋 Quick Setup Checklist

Copy and paste these commands in order:

### 1. Create Backend `.env` file:
```powershell
cd backend
@"
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MOCK_STEAM_URL=http://localhost:3002
MONGODB_URI=mongodb://localhost:27017/cardaskins
REDIS_HOST=localhost
REDIS_PORT=6379
BLOCKFROST_PROJECT_ID=
BLOCKFROST_NETWORK=testnet
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
"@ | Out-File -FilePath .env -Encoding utf8
cd ..
```

### 2. Create Mock Steam `.env` file:
```powershell
cd mock-steam
@"
PORT=3002
FRONTEND_URL=http://localhost:5173
"@ | Out-File -FilePath .env -Encoding utf8
cd ..
```

### 3. Create Frontend `.env` file:
```powershell
cd frontend
@"
VITE_API_URL=http://localhost:3001/api
VITE_MOCK_STEAM_URL=http://localhost:3002
VITE_BLOCKFROST_PROJECT_ID=
VITE_BLOCKFROST_NETWORK=testnet
"@ | Out-File -FilePath .env -Encoding utf8
cd ..
```

---

## 🎯 Minimum Setup (Project Works with Mock Mode)

**If you just want to run the project NOW without MongoDB/Redis:**

1. ✅ Create the 3 `.env` files above (with empty Blockfrost keys)
2. ✅ The project will run in **mock mode** without database/queue features
3. ✅ All services will start and the UI will work
4. ⚠️ Some features (data persistence, trade queues) won't work

**To enable full functionality, you need MongoDB and Redis (Steps 4-5 above).**

---

## 🚀 Start the Project

Once all `.env` files are created:

```powershell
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

1. **Backend:** http://localhost:3001/api/health
   - Should return: `{"success":true,"message":"CardaSkins API is running"}`

2. **Frontend:** http://localhost:5173
   - Should show the CardaSkins homepage

3. **Mock Steam:** http://localhost:3002/login
   - Should show the Steam login page

---

## 📝 Notes

- **Without MongoDB:** Server will start but won't save user/inventory data
- **Without Redis:** Server will start but trade queue features won't work
- **Without Blockfrost:** Server will use mock blockchain functions (NFT minting simulated)
- **All three services can run independently** - they'll warn but continue working

---

## 🆘 Troubleshooting

### MongoDB Connection Failed?
- Check if MongoDB is running: `mongosh --eval "db.version()"`
- Windows: Check Services → MongoDB should be running
- Verify `MONGODB_URI` in `backend/.env`

### Redis Connection Failed?
- Check if Redis is running: `redis-cli ping` (should return "PONG")
- Try Docker: `docker run -d -p 6379:6379 redis`
- Verify `REDIS_HOST` and `REDIS_PORT` in `backend/.env`

### Port Already in Use?
- Backend (3001): Change `PORT` in `backend/.env`
- Frontend (5173): Change `port` in `frontend/vite.config.js`
- Mock Steam (3002): Change `PORT` in `mock-steam/.env`

---

## 🎉 You're All Set!

Once you've created the 3 `.env` files (and optionally installed MongoDB/Redis), your project will work completely!

