# CardaSkins - Complete Setup Guide

This guide walks you through all manual steps required to run the CardaSkins project.

## 📋 Prerequisites Checklist

Before starting, ensure you have installed:

- [ ] **Node.js 18+** ([Download](https://nodejs.org/))
- [ ] **MongoDB** ([Download](https://www.mongodb.com/try/download/community))
- [ ] **Redis** ([Download](https://redis.io/download))
- [ ] **Git** (if cloning from repository)
- [ ] **Blockfrost API Key** ([Get one here](https://blockfrost.io/))

---

## 🚀 Step-by-Step Setup

### Step 1: Install Prerequisites

#### 1.1 Install Node.js
- Download and install Node.js 18+ from [nodejs.org](https://nodejs.org/)
- Verify installation:
  ```bash
  node --version  # Should show v18.x.x or higher
  npm --version   # Should show version number
  ```

#### 1.2 Install MongoDB
**Windows:**
- Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
- Run installer and follow setup wizard
- MongoDB will be installed as a Windows service

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

Verify MongoDB is running:
```bash
mongod --version
```

#### 1.3 Install Redis
**Windows:**
- Download Redis from [redis.io/download](https://redis.io/download)
- Or use WSL: `wsl --install` then `sudo apt-get install redis-server`
- Or use Docker: `docker run -d -p 6379:6379 redis`

**macOS:**
```bash
brew install redis
brew services start redis
```

**Linux:**
```bash
sudo apt-get update
sudo apt-get install redis-server
sudo systemctl start redis-server
sudo systemctl enable redis-server
```

Verify Redis is running:
```bash
redis-cli ping  # Should return "PONG"
```

#### 1.4 Get Blockfrost API Key
1. Go to [blockfrost.io](https://blockfrost.io/)
2. Sign up for a free account
3. Create a new project (select Testnet for development)
4. Copy your Project ID (you'll use this in `.env` files)

---

### Step 2: Clone/Download Project

If using Git:
```bash
git clone <repository-url>
cd CardaSkins
```

Or extract the project folder if you have it as a ZIP file.

---

### Step 3: Install Dependencies

#### 3.1 Install Backend Dependencies
```bash
cd backend
npm install
```

#### 3.2 Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

#### 3.3 Install Mock Steam Dependencies
```bash
cd ../mock-steam
npm install
```

---

### Step 4: Create Environment Files

#### 4.1 Create Backend `.env` File

Create a file named `.env` in the `/backend` folder:

**Location:** `backend/.env`

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MOCK_STEAM_URL=http://localhost:3002

MONGODB_URI=mongodb://localhost:27017/cardaskins

REDIS_HOST=localhost
REDIS_PORT=6379

BLOCKFROST_PROJECT_ID=your_blockfrost_project_id_here
BLOCKFROST_NETWORK=testnet

JWT_SECRET=your_random_secret_key_change_this_in_production
```

**⚠️ Important:** Replace `your_blockfrost_project_id_here` with your actual Blockfrost Project ID from Step 1.4

**⚠️ Important:** Replace `your_random_secret_key_change_this_in_production` with a random string (e.g., use `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

#### 4.2 Create Frontend `.env` File

Create a file named `.env` in the `/frontend` folder:

**Location:** `frontend/.env`

```env
VITE_API_URL=http://localhost:3001/api
VITE_MOCK_STEAM_URL=http://localhost:3002
VITE_BLOCKFROST_PROJECT_ID=your_blockfrost_project_id_here
VITE_BLOCKFROST_NETWORK=testnet
```

**⚠️ Important:** Replace `your_blockfrost_project_id_here` with your actual Blockfrost Project ID (same as backend)

#### 4.3 Create Mock Steam `.env` File

Create a file named `.env` in the `/mock-steam` folder:

**Location:** `mock-steam/.env`

```env
PORT=3002
FRONTEND_URL=http://localhost:5173
```

---

### Step 5: Start Services

You need to run **5 services** simultaneously. You'll need **5 terminal windows/tabs**.

#### 5.1 Terminal 1: Start MongoDB

**Windows:**
- MongoDB should be running as a service automatically
- If not, open Services and start "MongoDB" service
- Or run: `net start MongoDB`

**macOS/Linux:**
```bash
mongod
```

You should see: `[initandlisten] waiting for connections on port 27017`

#### 5.2 Terminal 2: Start Redis

**Windows (WSL):**
```bash
wsl
redis-server
```

**macOS/Linux:**
```bash
redis-server
```

You should see: `Ready to accept connections`

#### 5.3 Terminal 3: Start Backend

```bash
cd CardaSkins/backend
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 CardaSkins backend running on port 3001
✅ Trade confirmation worker started
```

#### 5.4 Terminal 4: Start Mock Steam Service

```bash
cd CardaSkins/mock-steam
npm run dev
```

You should see:
```
🎮 Mock Steam API running on port 3002
```

#### 5.5 Terminal 5: Start Frontend

```bash
cd CardaSkins/frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### Step 6: Verify Everything is Working

1. **Open Browser:** Navigate to `http://localhost:5173`

2. **Check All Services:**
   - Frontend: http://localhost:5173 ✅
   - Backend API: http://localhost:3001/api/health ✅
   - Mock Steam: http://localhost:3002/login ✅

3. **Test the Application:**
   - Click "Steam Login" and enter any username
   - You should see inventory items
   - Try connecting a wallet (if you have a Cardano wallet extension)

---

## 🔧 Troubleshooting

### MongoDB Not Starting

**Error:** `mongod: command not found`
- **Solution:** Make sure MongoDB is installed and added to PATH

**Error:** `Address already in use` (port 27017)
- **Solution:** MongoDB is already running, you can skip this step

### Redis Not Starting

**Error:** `redis-server: command not found`
- **Solution:** Install Redis (see Step 1.3)

**Error:** `Address already in use` (port 6379)
- **Solution:** Redis is already running, you can skip this step

### Backend Won't Start

**Error:** `MongoDB connection error`
- **Solution:** Make sure MongoDB is running (Terminal 1)

**Error:** `Failed to connect to Redis`
- **Solution:** Make sure Redis is running (Terminal 2)

**Error:** `Cannot find module`
- **Solution:** Run `npm install` in the backend folder again

### Frontend Won't Start

**Error:** `Cannot find module`
- **Solution:** Run `npm install` in the frontend folder again

**Error:** `Port 5173 already in use`
- **Solution:** Close other applications using port 5173, or change port in `vite.config.js`

### API Connection Errors

**Error:** `Failed to fetch` or CORS errors
- **Solution:** Check that backend is running on port 3001 and check `.env` files match

### Blockfrost Errors

**Error:** `Invalid project ID` or `401 Unauthorized`
- **Solution:** Check your Blockfrost Project ID in `.env` files is correct

---

## 📝 Quick Start Script (Optional)

You can create a startup script to run all services at once:

**Windows (`start-all.bat`):**
```batch
@echo off
start "MongoDB" cmd /k "echo MongoDB should be running as service"
start "Redis" cmd /k "redis-server"
start "Backend" cmd /k "cd backend && npm run dev"
start "Mock Steam" cmd /k "cd mock-steam && npm run dev"
start "Frontend" cmd /k "cd frontend && npm run dev"
echo All services starting...
```

**macOS/Linux (`start-all.sh`):**
```bash
#!/bin/bash
# Start MongoDB (if not running as service)
mongod &

# Start Redis
redis-server &

# Start Backend
cd backend && npm run dev &

# Start Mock Steam
cd ../mock-steam && npm run dev &

# Start Frontend
cd ../frontend && npm run dev &

echo "All services starting..."
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:3001"
echo "Mock Steam: http://localhost:3002"
```

Make executable: `chmod +x start-all.sh`

---

## 🎯 Next Steps After Setup

1. **Test Steam Login:**
   - Click "Steam Login" button
   - Enter any username (e.g., "testuser")
   - You should see mock inventory items

2. **Connect Wallet:**
   - Install a Cardano wallet extension (Nami, Eternl, etc.)
   - Click "Connect Wallet" in navbar
   - Select your wallet and approve connection

3. **Explore Features:**
   - Browse Marketplace
   - Try Meme Mode
   - Test Hydra Mode
   - Test Midnight Private Mode

---

## 📦 Project Structure Summary

```
CardaSkins/
├── backend/          → Express API (port 3001)
├── frontend/         → React App (port 5173)
├── mock-steam/       → Mock Steam API (port 3002)
├── contracts/        → Smart contract docs
├── README.md         → Main documentation
└── SETUP.md          → This file
```

---

## ❓ Need Help?

- Check the main [README.md](./README.md) for feature documentation
- Verify all `.env` files are created correctly
- Ensure all services are running in separate terminals
- Check console logs for specific error messages

---

## ✅ Setup Complete Checklist

- [ ] Node.js installed and verified
- [ ] MongoDB installed and running
- [ ] Redis installed and running
- [ ] Blockfrost API key obtained
- [ ] Dependencies installed (backend, frontend, mock-steam)
- [ ] `.env` files created in all 3 folders
- [ ] All 5 services started and running
- [ ] Frontend accessible at http://localhost:5173
- [ ] Can login with Steam
- [ ] Can connect wallet (if installed)

**Once all checkboxes are complete, you're ready to use CardaSkins! 🎉**


