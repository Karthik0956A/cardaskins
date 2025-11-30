import Inventory from '../models/Inventory.js';
import { getUserInventory } from '../services/steamService.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

export const getMyInventory = asyncHandler(async (req, res) => {
  // Get steamId from request (could be from auth token or header)
  const steamUser = req.headers['x-steam-user'];
  
  if (!steamUser) {
    return res.status(401).json({
      success: false,
      message: 'Not authenticated'
    });
  }
  
  try {
    const userData = JSON.parse(steamUser);
    const steamId = userData.steamId;
    
    // Always fetch from mock Steam API first (this is the source of truth)
    let steamInventory = null;
    try {
      steamInventory = await getUserInventory(steamId);
      console.log(`✅ Fetched inventory from mock Steam for steamId: ${steamId}`);
    } catch (error) {
      console.error('❌ Steam API error:', error.message);
      // Continue to try MongoDB fallback
    }
    
    // Try to sync to MongoDB if connected
    const mongoose = await import('mongoose');
    if (mongoose.default.connection.readyState === 1 && steamInventory?.items) {
      try {
        for (const item of steamInventory.items || []) {
          await Inventory.findOneAndUpdate(
            { steamId, itemId: item.itemId },
            {
              steamId,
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
        console.log(`✅ Synced ${steamInventory.items?.length || 0} items to MongoDB`);
      } catch (error) {
        console.error('⚠️ MongoDB sync error (non-fatal):', error.message);
      }
    }
    
    // MERGE items from both Steam API and MongoDB
    // This ensures purchased items (in MongoDB) are visible even if Steam API doesn't have them
    const allItems = [];
    const itemMap = new Map(); // Use Map to deduplicate by itemId
    
    // First, add items from Steam API
    if (steamInventory?.items && steamInventory.items.length > 0) {
      for (const item of steamInventory.items) {
        if (!itemMap.has(item.itemId)) {
          itemMap.set(item.itemId, item);
        }
      }
    }
    
    // Then, add items from MongoDB (including purchased items)
    if (mongoose.default.connection.readyState === 1) {
      try {
        const mongoItems = await Inventory.find({ steamId });
        for (const item of mongoItems) {
          const itemObj = {
            itemId: item.itemId,
            name: item.name,
            image: item.image,
            float: item.float,
            wear: item.wear,
            rarity: item.rarity,
            valueUSD: item.valueUSD
          };
          // Only add if not already in map (MongoDB items override Steam items)
          if (!itemMap.has(item.itemId)) {
            itemMap.set(item.itemId, itemObj);
          } else {
            // Overwrite with MongoDB version (more up-to-date)
            itemMap.set(item.itemId, itemObj);
          }
        }
        console.log(`✅ Merged ${mongoItems.length} MongoDB items with Steam API items`);
      } catch (error) {
        console.error('⚠️ MongoDB query error (non-fatal):', error.message);
      }
    }
    
    // Convert Map to array
    const mergedItems = Array.from(itemMap.values());
    
    // Sort by itemId to keep consistent order (purchased items will appear)
    mergedItems.sort((a, b) => {
      // Put purchased items (bought_ prefix) at the end
      const aIsBought = a.itemId.startsWith('bought_');
      const bIsBought = b.itemId.startsWith('bought_');
      if (aIsBought && !bIsBought) return 1;
      if (!aIsBought && bIsBought) return -1;
      return a.itemId.localeCompare(b.itemId);
    });
    
    console.log(`✅ Returning ${mergedItems.length} total items (Steam + MongoDB merged)`);
    
    return res.json({
      success: true,
      items: mergedItems
    });
  } catch (error) {
    console.error('❌ Inventory error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid authentication'
    });
  }
});

export const getInventory = asyncHandler(async (req, res) => {
  const { steamId } = req.params;
  
  if (!steamId) {
    return res.status(400).json({
      success: false,
      message: 'SteamId is required'
    });
  }
  
  // Fetch from mock Steam API and sync with MongoDB
  try {
    const steamInventory = await getUserInventory(steamId);
    
    // Sync items to MongoDB
    for (const item of steamInventory.items || []) {
      await Inventory.findOneAndUpdate(
        { itemId: item.itemId },
        {
          steamId,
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
    
    // Get all items from MongoDB
    const items = await Inventory.find({ steamId });
    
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
    // If Steam API fails, return MongoDB data
    const items = await Inventory.find({ steamId });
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
  }
});

