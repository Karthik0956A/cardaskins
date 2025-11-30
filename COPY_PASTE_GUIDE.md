# 📋 Copy & Paste Setup Guide

## What You Need to Paste Manually (3 Files)

---

## 📄 FILE 1: `backend/.env`

**Step 1:** Create a new file called `.env` in the `backend` folder

**Step 2:** Copy and paste this entire block:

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

**Save the file.**

---

## 📄 FILE 2: `mock-steam/.env`

**Step 1:** Create a new file called `.env` in the `mock-steam` folder

**Step 2:** Copy and paste this entire block:

```env
PORT=3002
FRONTEND_URL=http://localhost:5173
```

**Save the file.**

---

## 📄 FILE 3: `frontend/.env`

**Step 1:** Create a new file called `.env` in the `frontend` folder

**Step 2:** Copy and paste this entire block:

```env
VITE_API_URL=http://localhost:3001/api
VITE_MOCK_STEAM_URL=http://localhost:3002
VITE_BLOCKFROST_PROJECT_ID=
VITE_BLOCKFROST_NETWORK=testnet
```

**Save the file.**

---

## ✅ Done! 

After creating these 3 files, your project will work!

### 🚀 To Start:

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

Visit: **http://localhost:5173**

---

## 🔧 Optional Enhancements (Later)

### Generate a Secure JWT Secret:

Instead of `change_this_to_random_string_in_production`, run:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and replace the `JWT_SECRET` value in `backend/.env`.

### Add MongoDB (for Database):

1. Install MongoDB: https://www.mongodb.com/try/download/community
2. The `MONGODB_URI` in `backend/.env` is already set correctly

### Add Redis (for Job Queues):

**Option 1 - Docker (Easiest):**
```powershell
docker run -d -p 6379:6379 redis
```

**Option 2 - Install Locally:**
- Windows: https://github.com/microsoftarchive/redis/releases
- Mac: `brew install redis`
- Linux: `sudo apt install redis-server`

### Add Blockfrost API (for Real Blockchain):

1. Sign up: https://blockfrost.io/
2. Get your Project ID
3. Add to both `backend/.env` and `frontend/.env`:
   ```env
   BLOCKFROST_PROJECT_ID=your_project_id_here
   ```

---

## 📝 Quick Reference

| File | Location | Required? |
|------|----------|-----------|
| `backend/.env` | `D:\CardaSkins\backend\.env` | ✅ Yes |
| `mock-steam/.env` | `D:\CardaSkins\mock-steam\.env` | ✅ Yes |
| `frontend/.env` | `D:\CardaSkins\frontend\.env` | ✅ Yes |

**All 3 files are REQUIRED for the project to run!**

---

## 🆘 Troubleshooting

**"File not found" errors?**
- Make sure you create the file in the correct folder
- File name must be exactly `.env` (not `.env.txt`)

**Port already in use?**
- Backend (3001): Change `PORT=3001` to `PORT=3003` in `backend/.env`
- Frontend (5173): Change `port: 5173` to `port: 5174` in `frontend/vite.config.js`
- Mock Steam (3002): Change `PORT=3002` to `PORT=3004` in `mock-steam/.env`

**MongoDB/Redis not working?**
- The project will still run without them (in mock mode)
- You'll see warnings but the server will start

---

## 🎉 You're Ready!

Create the 3 files above and start the services!

