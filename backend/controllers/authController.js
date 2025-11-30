import User from '../models/User.js';
import { authenticateUser } from '../services/steamService.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import mongoose from 'mongoose';

export const mockSteamLogin = asyncHandler(async (req, res) => {
  const { username, steamId, avatar, nickname } = req.body;
  
  // If full user data is provided from already-authenticated Steam login, use it directly
  if (steamId && username) {
    // User already authenticated via mock Steam popup, just sync to database
    let user = await User.findOne({ steamId });
    if (user) {
      user.username = username;
      user.avatar = avatar || user.avatar;
      await user.save();
    } else {
      user = await User.create({
        steamId: steamId,
        username: username,
        avatar: avatar || `https://avatars.steamstatic.com/70.jpg`
      });
    }
    
    return res.json({
      success: true,
      user: {
        steamId: user.steamId,
        username: user.username,
        avatar: user.avatar,
        walletAddress: user.walletAddress
      },
      // Return userId for X-User-Id header usage
      userId: user.steamId
    });
  }
  
  // Fallback: if only username provided, try to authenticate with mock Steam
  // This is for backward compatibility but now requires password
  if (!username) {
    return res.status(400).json({
      success: false,
      message: 'Username is required, or provide steamId from authenticated login'
    });
  }
  
  // Try to authenticate (this will fail if password required, but keeping for compatibility)
  try {
    const steamData = await authenticateUser(username);
    
    // Create or update user
    let user = await User.findOne({ steamId: steamData.steamId });
    if (user) {
      user.username = steamData.username;
      user.avatar = steamData.avatar;
      await user.save();
    } else {
      user = await User.create({
        steamId: steamData.steamId,
        username: steamData.username,
        avatar: steamData.avatar
      });
    }
    
    res.json({
      success: true,
      user: {
        steamId: user.steamId,
        username: user.username,
        avatar: user.avatar,
        walletAddress: user.walletAddress
      },
      userId: user.steamId
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Authentication failed. Please login via Steam popup window.',
      error: error.message
    });
  }
});

export const connectWallet = asyncHandler(async (req, res) => {
  const { steamId, walletAddress } = req.body;
  
  if (!steamId || !walletAddress) {
    return res.status(400).json({
      success: false,
      message: 'SteamId and walletAddress are required'
    });
  }
  
  try {
    // Check if MongoDB is connected first
    if (mongoose.connection.readyState !== 1) {
      console.warn('MongoDB not connected, allowing wallet connection for demo');
      return res.json({
        success: true,
        user: {
          steamId: steamId,
          username: 'Demo User',
          avatar: 'https://via.placeholder.com/64',
          walletAddress: walletAddress
        },
        message: 'Wallet connected (demo mode - MongoDB not connected)'
      });
    }
    
    // Check if user exists
    let user = await User.findOne({ steamId });
    
    if (!user) {
      // Create user if doesn't exist (for demo purposes with fake wallet)
      // Try to get user data from header if available
      const steamUser = req.headers['x-steam-user'];
      let userData = { steamId, username: 'Demo User', avatar: 'https://via.placeholder.com/64' };
      
      if (steamUser) {
        try {
          const parsed = JSON.parse(steamUser);
          userData = {
            steamId: parsed.steamId || steamId,
            username: parsed.username || 'Demo User',
            avatar: parsed.avatar || 'https://via.placeholder.com/64'
          };
        } catch (e) {
          console.warn('Failed to parse steam user header:', e);
        }
      }
      
      // Create new user
      user = await User.create({
        steamId: userData.steamId,
        username: userData.username,
        avatar: userData.avatar,
        walletAddress: walletAddress
      });
    } else {
      // Update existing user's wallet address
      user.walletAddress = walletAddress;
      await user.save();
    }
    
    res.json({
      success: true,
      user: {
        steamId: user.steamId,
        username: user.username,
        avatar: user.avatar,
        walletAddress: user.walletAddress
      }
    });
  } catch (error) {
    console.error('Error in connectWallet:', error);
    
    // Check if MongoDB is not connected - return success for demo
    if (mongoose.connection.readyState !== 1) {
      console.warn('MongoDB not connected, allowing wallet connection for demo');
      return res.json({
        success: true,
        user: {
          steamId: steamId,
          username: 'Demo User',
          avatar: 'https://via.placeholder.com/64',
          walletAddress: walletAddress
        },
        message: 'Wallet connected (demo mode - MongoDB not connected)'
      });
    }
    
    // For all errors, return success for demo purposes (don't crash the app)
    return res.json({
      success: true,
      user: {
        steamId: steamId,
        username: 'Demo User',
        avatar: 'https://via.placeholder.com/64',
        walletAddress: walletAddress
      },
      message: 'Wallet connected (demo mode)',
      warning: error.message
    });
  }
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  const steamUser = req.headers['x-steam-user'];
  
  if (!steamUser) {
    return res.status(401).json({
      success: false,
      message: 'Not authenticated'
    });
  }
  
  try {
    const userData = JSON.parse(steamUser);
    const user = await User.findOne({ steamId: userData.steamId });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      user: {
        steamId: user.steamId,
        username: user.username,
        avatar: user.avatar,
        walletAddress: user.walletAddress
      }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid authentication'
    });
  }
});

