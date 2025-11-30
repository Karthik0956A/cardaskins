# ⚡ Quick Exit Mock Mode

## Fastest Way to Enable Full Functionality

### Option 1: Use Docker (Easiest - 2 Commands!)

```powershell
# Start MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Start Redis
docker run -d -p 6379:6379 --name redis redis:latest
```

**Done!** MongoDB and Redis are now running. Restart your backend service.

---

### Option 2: Use Cloud Services (No Installation!)

#### MongoDB Atlas (Free):
1. Sign up: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster (M0)
3. Create database user
4. Get connection string
5. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cardaskins
   ```

#### Redis Cloud (Free):
1. Sign up: https://redis.com/try-free/
2. Create free database
3. Get connection details
4. Update `backend/.env`:
   ```env
   REDIS_HOST=your-host.redislabs.com
   REDIS_PORT=12345
   REDIS_PASSWORD=your_password
   ```

---

### Option 3: Run Setup Script

```powershell
.\setup-production.ps1
```

This interactive script will:
- Check if MongoDB/Redis are running
- Guide you through setup
- Update your `.env` files automatically

---

## After Setup

1. **Restart backend:**
   ```powershell
   cd backend
   npm run dev
   ```

2. **Check console for:**
   ```
   ✅ MongoDB connected successfully
   ✅ Redis connected
   ```

3. **Verify at:** http://localhost:3001/api/health

---

## What Changes?

**Before (Mock Mode):**
- ❌ No data persistence
- ❌ No job queues
- ❌ Mock blockchain interactions

**After (Full Mode):**
- ✅ Data persists across restarts
- ✅ Background job processing works
- ✅ Real database storage
- ✅ Queue system functional

---

## Need Help?

See `EXIT_MOCK_MODE.md` for detailed instructions.

