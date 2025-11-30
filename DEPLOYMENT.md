# CardaSkins Deployment Guide

## ✅ Deployment Setup Complete!

Your CardaSkins application is now configured for a single deployment on Render.com. All code has been pushed to GitHub.

## 🚀 Render Deployment Steps

### 1. Connect to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Blueprint"** (or **"Web Service"**)
3. Connect your GitHub repository: `Karthik0956A/cardaskins`
4. Render will automatically detect the `render.yaml` file

### 2. Configure Environment Variables

In the Render dashboard, set the following environment variables:

**Required:**
- `MONGODB_URI` - Your MongoDB connection string (e.g., from MongoDB Atlas)
  - Format: `mongodb+srv://username:password@cluster.mongodb.net/cardaskins`
- `BLOCKFROST_PROJECT_ID` - Your Blockfrost API project ID
- `BLOCKFROST_NETWORK` - Network (default: `preprod`)

**Optional (but recommended):**
- `REDIS_HOST` - Redis hostname (if using Redis)
- `REDIS_PORT` - Redis port (default: 6379)
- `REDIS_PASSWORD` - Redis password (if required)
- `NODE_ENV` - Set to `production`

### 3. Deploy

Render will automatically:
1. Build the frontend (runs `npm run build:frontend` in backend directory)
2. Start the backend server (runs `npm start` in backend directory)
3. Serve both frontend and backend from a single URL

### 4. Post-Deployment

After deployment:
1. Your app will be available at: `https://your-app-name.onrender.com`
2. The backend API will be at: `https://your-app-name.onrender.com/api`
3. The mock Steam login will be at: `https://your-app-name.onrender.com/api/mock-steam/login`

## 📋 What Was Changed

### Backend (`backend/server.js`)
- ✅ Integrated static file serving for frontend
- ✅ Added SPA fallback for React Router
- ✅ Integrated mock-steam routes into backend
- ✅ Production-ready configuration

### Frontend
- ✅ Updated API URLs to use relative paths in production
- ✅ Updated login flow to work with integrated mock-steam
- ✅ Production build configuration

### Build Configuration
- ✅ `render.yaml` - Render deployment configuration
- ✅ `package.json` - Root package.json with build scripts
- ✅ `backend/package.json` - Added build scripts

### Mock Steam Service
- ✅ Integrated into backend as routes (`/api/mock-steam/*`)
- ✅ Login page available at `/api/mock-steam/login`

## 🔧 Build Process

When deploying, Render will:
1. Install dependencies: `npm install` (in backend)
2. Build frontend: `npm run build:frontend` (builds React app)
3. Start server: `npm start` (starts Express server serving both frontend and backend)

## 🌐 Production URLs

- **Main App**: `https://your-app.onrender.com`
- **API Health**: `https://your-app.onrender.com/api/health`
- **Steam Login**: `https://your-app.onrender.com/api/mock-steam/login`
- **API Base**: `https://your-app.onrender.com/api`

## 📝 Notes

1. **MongoDB**: You need to set up MongoDB Atlas (free tier works) and add the connection string
2. **Redis**: Optional - Only needed if you want queue processing. Can skip for initial deployment.
3. **Blockfrost**: Get your API key from [Blockfrost.io](https://blockfrost.io)
4. **Cold Starts**: Free tier on Render has cold starts. Consider paid tier for production.

## 🐛 Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Check Render build logs for specific errors

### Frontend Not Loading
- Verify frontend was built (check build logs)
- Check that `frontend/dist` exists after build

### API Errors
- Verify environment variables are set correctly
- Check MongoDB connection string format
- Check Render service logs

### Mock Steam Login Not Working
- Verify the route is accessible: `/api/mock-steam/login`
- Check browser console for CORS errors
- Verify frontend is using correct API URLs

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Setup](https://www.mongodb.com/cloud/atlas)
- [Blockfrost Documentation](https://docs.blockfrost.io)

---

**Status**: ✅ Ready for deployment on Render.com

