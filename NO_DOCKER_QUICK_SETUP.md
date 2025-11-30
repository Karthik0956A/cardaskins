# ⚡ Quick Setup Without Docker

## Fastest Options (No Installation Needed!)

---

## 🗄️ MongoDB Setup (5 minutes)

### Option 1: MongoDB Atlas (Cloud - FREE) ⭐ RECOMMENDED

1. **Sign up:** https://www.mongodb.com/cloud/atlas/register
2. **Create Free Cluster:**
   - Click "Build a Database"
   - Choose **FREE** tier (M0)
   - Select closest region
   - Create cluster (takes 3-5 minutes)
3. **Create Database User:**
   - Username: `cardaskins`
   - Password: (create a secure password - save it!)
   - Click "Create Database User"
4. **Whitelist IP:**
   - Click "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (adds 0.0.0.0/0)
   - Click "Confirm"
5. **Get Connection String:**
   - Click "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your password
   - Example: `mongodb+srv://cardaskins:yourpassword@cluster0.xxxxx.mongodb.net/cardaskins?retryWrites=true&w=majority`

6. **Update `backend/.env`:**
   ```env
   MONGODB_URI=mongodb+srv://cardaskins:yourpassword@cluster0.xxxxx.mongodb.net/cardaskins?retryWrites=true&w=majority
   ```

---

## 🔴 Redis Setup (5 minutes)

### Option 1: Redis Cloud (FREE) ⭐ RECOMMENDED

1. **Sign up:** https://redis.com/try-free/
2. **Create Free Database:**
   - Click "Create" or "Get Started"
   - Choose **Free** plan
   - Select region closest to you
   - Create database (takes 1-2 minutes)
3. **Get Connection Details:**
   - Click on your database
   - Copy these values:
     - **Endpoint/Host:** `redis-xxxxx.cloud.redislabs.com`
     - **Port:** `12345` (your port)
     - **Password:** (click "Show" to reveal)

4. **Update `backend/.env`:**
   ```env
   REDIS_HOST=redis-xxxxx.cloud.redislabs.com
   REDIS_PORT=12345
   REDIS_PASSWORD=your_password_here
   ```

**Note:** Add `REDIS_PASSWORD` line if it doesn't exist in your `.env` file.

---

## 🔑 Blockfrost API Setup

You'll paste your Blockfrost API key - I'll configure it for you!

Just provide:
- **Project ID:** `your_project_id_here`
- **Network:** `testnet` or `mainnet`

---

## ✅ After Setup

1. **Update `.env` files** with your connection strings
2. **Restart backend:**
   ```powershell
   cd backend
   npm run dev
   ```
3. **Look for:**
   ```
   ✅ MongoDB connected successfully
   ✅ Redis connected
   ```

---

## 🚀 Quick Start Commands

### MongoDB Atlas:
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster
3. Get connection string
4. Update `backend/.env` with `MONGODB_URI=`

### Redis Cloud:
1. Go to: https://redis.com/try-free/
2. Create free database
3. Get connection details
4. Update `backend/.env` with `REDIS_HOST=`, `REDIS_PORT=`, `REDIS_PASSWORD=`

### Blockfrost:
- Paste your API key and I'll configure it!

---

## 📝 Summary

| Service | Option | Time | Cost |
|---------|--------|------|------|
| MongoDB | Atlas Cloud | 5 min | FREE |
| Redis | Redis Cloud | 5 min | FREE |
| Blockfrost | You'll paste | 1 min | FREE |

**Total setup time: ~10 minutes, all FREE!**

