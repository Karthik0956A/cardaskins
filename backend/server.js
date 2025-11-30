import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import config from './config.js';
import { connectDB } from './db.js';
import { seedMarketplaceIfEmpty } from './utils/seedMarketplace.js';

// Import routes
import authRoutes from './routes/auth.js';
import inventoryRoutes from './routes/inventory.js';
import nftRoutes from './routes/nft.js';
import tradeRoutes from './routes/trade.js';
import memeRoutes from './routes/meme.js';
import fakeSteamRoutes from './routes/fakeSteam.js';
import mockSteamRoutes from './routes/mockSteam.js';
import listingsRoutes from './routes/listings.js';
import userRoutes from './routes/user.js';
// Import error handler
import { errorHandler } from './middlewares/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors({
  origin: config.frontendUrl || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes (MUST come before static files)
app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/nft', nftRoutes);
app.use('/api/trade', tradeRoutes);
app.use('/api/memes', memeRoutes);
app.use('/api/fake-steam', fakeSteamRoutes);
app.use('/api/mock-steam', mockSteamRoutes);
app.use('/api/listings', listingsRoutes);
app.use('/api/user', userRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'CardaSkins API is running' });
});

// Serve static files from frontend build directory (for production)
const frontendBuildPath = path.join(__dirname, '..', 'frontend', 'dist');
const indexHtmlPath = path.join(frontendBuildPath, 'index.html');

// Only serve static files if dist directory exists (production build)
import { existsSync } from 'fs';
if (existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));
  
  // SPA Fallback: serve index.html for all non-API routes
  // This allows React Router to handle client-side routing
  app.get('*', (req, res, next) => {
    // Don't serve index.html for API routes
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(indexHtmlPath, (err) => {
      if (err) {
        next(err);
      }
    });
  });
} else {
  console.warn('⚠️  Frontend build not found. Run "npm run build" in frontend directory or "npm run build:frontend" in backend directory.');
}

// Error handler
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    await connectDB();
    
    // Seed marketplace if empty (only if MongoDB is connected)
    if (mongoose.connection.readyState === 1) {
      await seedMarketplaceIfEmpty();
    }

    app.listen(config.port, () => {
      console.log(`🚀 CardaSkins backend running on port ${config.port}`);
      console.log(`📡 Environment: ${config.env}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

// Import worker (this will start the queue worker)
import './workers/tradeWorker.js';

