# ⚡ Quick Setup - Copy & Paste Guide

## 🎯 What You Need to Paste Manually

### Option 1: Use the Automatic Setup Script (Easiest!)

Run this PowerShell command in the project root:

```powershell
.\setup-env.ps1
```

This will automatically create all 3 `.env` files for you!

---

### Option 2: Manual Setup (Copy & Paste)

## 📄 File 1: `backend/.env`

**Create file:** `backend/.env`

**Paste this content:**

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MOCK_STEAM_URL=http://localhost:3002
MONGODB_URI=mongodb://localhost:27017/cardaskins
REDIS_HOST=localhost
REDIS_PORT=6379
BLOCKFROST_PROJECT_ID=
BLOCKFROST_NETWORK=testnet
JWT_SECRET=change_this_to_random_string_in_production
```

---

## 📄 File 2: `mock-steam/.env`

**Create file:** `mock-steam/.env`

**Paste this content:**

```env
PORT=3002
FRONTEND_URL=http://localhost:5173
```

---

## 📄 File 3: `frontend/.env`

**Create file:** `frontend/.env`

**Paste this content:**

```env
VITE_API_URL=http://localhost:3001/api
VITE_MOCK_STEAM_URL=http://localhost:3002
VITE_BLOCKFROST_PROJECT_ID=
VITE_BLOCKFROST_NETWORK=testnet
```

---

## ✅ That's It!

Once you create these 3 files, the project will work in **mock mode**.

### Optional (for full functionality):

- **MongoDB** - For database features
- **Redis** - For job queue features  
- **Blockfrost API Key** - For real blockchain features

See `SETUP_GUIDE.md` for detailed instructions on these.

---

## 🚀 Start Services

```powershell
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd mock-steam
npm run dev

# Terminal 3
cd frontend
npm run dev
```

Then visit: **http://localhost:5173**

