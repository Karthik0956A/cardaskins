import User from '../models/User.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

/**
 * POST /user/wallet
 * Connect wallet address to user account
 * Uses X-User-Id header for authentication
 * 
 * Body: {
 *   walletAddress: string (Cardano address)
 * }
 * 
 * Note: This is a placeholder - blockchain integration will be added later
 */
export const connectWallet = asyncHandler(async (req, res) => {
  const userId = req.headers['x-user-id'];
  const { walletAddress } = req.body;
  
  if (!userId) {
    return res.status(401).json({
      success: false,
      message: 'X-User-Id header is required'
    });
  }
  
  if (!walletAddress) {
    return res.status(400).json({
      success: false,
      message: 'walletAddress is required'
    });
  }
  
  // Find user by steamId (userId is steamId)
  let user = await User.findOne({ steamId: userId });
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found. Please login first.'
    });
  }
  
  // Update wallet address
  user.walletAddress = walletAddress;
  await user.save();
  
  res.json({
    success: true,
    user: {
      steamId: user.steamId,
      username: user.username,
      walletAddress: user.walletAddress
    },
    message: 'Wallet address saved successfully'
  });
});

