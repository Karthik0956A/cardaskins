import Inventory from '../models/Inventory.js';
import { getUserInventory } from '../services/steamService.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

/**
 * GET /fake-steam/inventory
 * Get fake Steam inventory for authenticated user
 * Uses X-User-Id header for authentication (simple header-based auth)
 */
export const getInventory = asyncHandler(async (req, res) => {
  // Get userId from X-User-Id header (simple auth as per requirements)
  const userId = req.headers['x-user-id'];
  
  if (!userId) {
    return res.status(401).json({
      success: false,
      message: 'X-User-Id header is required'
    });
  }
  
  try {
    // Fetch from mock Steam API and sync with MongoDB
    let steamInventory = { items: [] };
    
    try {
      steamInventory = await getUserInventory(userId);
      
      // Sync items to MongoDB
      for (const item of steamInventory.items || []) {
        await Inventory.findOneAndUpdate(
          { steamId: userId, itemId: item.itemId },
          {
            steamId: userId,
            itemId: item.itemId,
            name: item.name,
            image: item.image,
            float: item.float,
            wear: item.wear,
            rarity: item.rarity,
            valueUSD: item.valueUSD
          },
          { upsert: true, new: true }
        );
      }
    } catch (error) {
      console.error('Steam API error (using MongoDB fallback):', error.message);
      // Continue to MongoDB fallback
    }
    
    // Get all items from MongoDB for this user
    const items = await Inventory.find({ steamId: userId });
    
    res.json({
      success: true,
      items: items.map(item => ({
        itemId: item.itemId,
        name: item.name,
        image: item.image,
        float: item.float,
        wear: item.wear,
        rarity: item.rarity,
        valueUSD: item.valueUSD
      }))
    });
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch inventory'
    });
  }
});

