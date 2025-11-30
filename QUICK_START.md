# 🚀 Quick Start Guide

## Prerequisites (Install These First!)

1. **Node.js 18+** - [Download](https://nodejs.org/)
2. **MongoDB** - [Download](https://www.mongodb.com/try/download/community)
3. **Redis** - [Download](https://redis.io/download) or use Docker: `docker run -d -p 6379:6379 redis`
4. **Blockfrost API Key** - [Get Free Key](https://blockfrost.io/)

---

## ⚡ 5-Minute Setup

### 1. Install Dependencies
```bash
# Backend
cd backend && npm install && cd ..

# Frontend  
cd frontend && npm install && cd ..

# Mock Steam
cd mock-steam && npm install && cd ..
```

### 2. Create Environment Files

**Create `backend/.env`:**
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MOCK_STEAM_URL=http://localhost:3002
MONGODB_URI=mongodb://localhost:27017/cardaskins
REDIS_HOST=localhost
REDIS_PORT=6379
BLOCKFROST_PROJECT_ID=your_blockfrost_project_id
BLOCKFROST_NETWORK=testnet
JWT_SECRET=change_this_to_random_string
```

**Create `frontend/.env`:**
```env
VITE_API_URL=http://localhost:3001/api
VITE_MOCK_STEAM_URL=http://localhost:3002
VITE_BLOCKFROST_PROJECT_ID=your_blockfrost_project_id
VITE_BLOCKFROST_NETWORK=testnet
```

**Create `mock-steam/.env`:**
```env
PORT=3002
FRONTEND_URL=http://localhost:5173
```

### 3. Start Services (5 Terminal Windows)

**Terminal 1 - MongoDB:**
```bash
mongod  # Or ensure MongoDB service is running
```

**Terminal 2 - Redis:**
```bash
redis-server  # Or ensure Redis service is running
```

**Terminal 3 - Backend:**
```bash
cd backend && npm run dev
```

**Terminal 4 - Mock Steam:**
```bash
cd mock-steam && npm run dev
```

**Terminal 5 - Frontend:**
```bash
cd frontend && npm run dev
```

### 4. Open Browser
Visit: **http://localhost:5173**

---

## 🐛 Common Issues

**MongoDB not starting?**
- Windows: Check Services, start "MongoDB"
- Mac/Linux: Run `mongod`

**Redis not starting?**
- Use Docker: `docker run -d -p 6379:6379 redis`

**Port already in use?**
- Change ports in `.env` files

**Can't connect to API?**
- Check all services are running
- Verify `.env` files are correct

---

## 📖 Full Setup Guide

For detailed setup instructions, see [SETUP.md](./SETUP.md)

---

## ✅ Verify Setup

1. ✅ Frontend loads at http://localhost:5173
2. ✅ Backend health check: http://localhost:3001/api/health
3. ✅ Mock Steam login: http://localhost:3002/login
4. ✅ Can login with any username
5. ✅ Can see inventory items

**All working? You're ready to go! 🎉**


