import Listing from '../models/Listing.js';
import Inventory from '../models/Inventory.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { generateListingId } from '../services/nftService.js';

/**
 * POST /listings
 * Create a new listing (simulates escrow by marking item as "in escrow")
 * Uses X-User-Id header for authentication
 * 
 * Body: {
 *   itemId: string,
 *   priceADA: number
 * }
 */
export const createListing = asyncHandler(async (req, res) => {
  const userId = req.headers['x-user-id'];
  const { itemId, priceADA } = req.body;
  
  if (!userId) {
    return res.status(401).json({
      success: false,
      message: 'X-User-Id header is required'
    });
  }
  
  if (!itemId || !priceADA) {
    return res.status(400).json({
      success: false,
      message: 'itemId and priceADA are required'
    });
  }
  
  // Check if item exists in user's inventory
  const item = await Inventory.findOne({ steamId: userId, itemId });
  
  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Item not found in your inventory'
    });
  }
  
  // Check if item is already listed
  const existingListing = await Listing.findOne({
    sellerSteamId: userId,
    itemId: itemId,
    status: { $in: ['active', 'pending'] }
  });
  
  if (existingListing) {
    return res.status(400).json({
      success: false,
      message: 'Item is already listed'
    });
  }
  
  // Generate listing ID (orderId)
  const orderId = generateListingId();
  
  // Create listing (simple escrow simulation - item is "sent to bot")
  // TODO: Later, NFT minting on Cardano will happen here
  const listing = await Listing.create({
    listingId: orderId,
    sellerSteamId: userId,
    itemId: itemId,
    priceADA: priceADA,
    status: 'active',
    nftPolicyId: null, // TODO: Will be set after NFT mint on Cardano
    nftAsset: null,    // TODO: Will be set after NFT mint on Cardano
    private: false,
  });
  
  res.json({
    success: true,
    listing: {
      orderId: listing.listingId,
      itemId: listing.itemId,
      priceADA: listing.priceADA,
      status: listing.status,
      createdAt: listing.createdAt
    },
    message: 'Item listed successfully (escrow simulation - item sent to bot)'
  });
});

/**
 * GET /listings/:orderId
 * Get a specific listing by orderId
 */
export const getListing = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  
  const listing = await Listing.findOne({ listingId: orderId });
  
  if (!listing) {
    return res.status(404).json({
      success: false,
      message: 'Listing not found'
    });
  }
  
  // Get item details
  const item = await Inventory.findOne({ 
    steamId: listing.sellerSteamId, 
    itemId: listing.itemId 
  });
  
  res.json({
    success: true,
    listing: {
      orderId: listing.listingId,
      itemId: listing.itemId,
      sellerSteamId: listing.sellerSteamId,
      priceADA: listing.priceADA,
      status: listing.status,
      item: item ? {
        name: item.name,
        image: item.image,
        float: item.float,
        wear: item.wear,
        rarity: item.rarity,
        valueUSD: item.valueUSD
      } : null,
      createdAt: listing.createdAt,
      updatedAt: listing.updatedAt
    }
  });
});

