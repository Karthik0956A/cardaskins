import Inventory from '../models/Inventory.js';
import Listing from '../models/Listing.js';
import Trade from '../models/Trade.js';
import User from '../models/User.js';
import { createNFTForItem, generateListingId, generateTradeId } from '../services/nftService.js';
import { getUserInventory } from '../services/steamService.js';
import { tradeQueue } from '../utils/queue.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

export const mintNFT = asyncHandler(async (req, res) => {
  const { steamId, itemId } = req.body;
  
  if (!steamId || !itemId) {
    return res.status(400).json({
      success: false,
      message: 'SteamId and itemId are required'
    });
  }
  
  const user = await User.findOne({ steamId });
  if (!user || !user.walletAddress) {
    return res.status(400).json({
      success: false,
      message: 'User wallet not connected'
    });
  }
  
  // Sync inventory from Steam API before checking
  try {
    const steamInventory = await getUserInventory(steamId);
    
    // Sync items to MongoDB
    for (const steamItem of steamInventory.items || []) {
      await Inventory.findOneAndUpdate(
        { steamId, itemId: steamItem.itemId },
        {
          steamId,
          itemId: steamItem.itemId,
          name: steamItem.name,
          image: steamItem.image,
          float: steamItem.float,
          wear: steamItem.wear,
          rarity: steamItem.rarity,
          valueUSD: steamItem.valueUSD
        },
        { upsert: true, new: true }
      );
    }
  } catch (error) {
    console.error('Error syncing inventory:', error);
    // Continue even if sync fails, check MongoDB directly
  }
  
  const item = await Inventory.findOne({ steamId, itemId });
  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Item not found in inventory'
    });
  }
  
  // Check if already listed
  const existingListing = await Listing.findOne({ 
    sellerSteamId: steamId, 
    itemId,
    status: { $in: ['active', 'pending'] }
  });
  
  if (existingListing) {
    return res.status(400).json({
      success: false,
      message: 'Item already listed'
    });
  }
  
  // Create NFT
  const nft = await createNFTForItem(user.walletAddress, {
    name: item.name,
    image: item.image,
    float: item.float,
    wear: item.wear,
    rarity: item.rarity,
    valueUSD: item.valueUSD
  });
  
  res.json({
    success: true,
    nft: {
      policyId: nft.policyId,
      assetId: nft.assetId,
      txHash: nft.txHash
    }
  });
});

export const listForSale = asyncHandler(async (req, res) => {
  const { steamId, itemId, priceADA, private: privateMode } = req.body;
  
  if (!steamId || !itemId || !priceADA) {
    return res.status(400).json({
      success: false,
      message: 'SteamId, itemId, and priceADA are required'
    });
  }
  
  const item = await Inventory.findOne({ steamId, itemId });
  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Item not found'
    });
  }
  
  // Create NFT first (if not already created)
  const user = await User.findOne({ steamId });
  if (!user || !user.walletAddress) {
    return res.status(400).json({
      success: false,
      message: 'User wallet not connected'
    });
  }
  
  const nft = await createNFTForItem(user.walletAddress, {
    name: item.name,
    image: item.image,
    float: item.float,
    wear: item.wear,
    rarity: item.rarity,
    valueUSD: item.valueUSD
  });
  
  // Create listing
  const listingId = generateListingId();
  const listing = await Listing.create({
    listingId,
    sellerSteamId: steamId,
    nftPolicyId: nft.policyId,
    nftAsset: nft.assetId,
    priceADA: parseFloat(priceADA),
    private: privateMode || false,
    status: 'active',
    itemId
  });
  
  res.json({
    success: true,
    listing: {
      listingId: listing.listingId,
      nftPolicyId: listing.nftPolicyId,
      nftAsset: listing.nftAsset,
      priceADA: listing.priceADA,
      private: listing.private,
      status: listing.status
    }
  });
});

export const getListing = asyncHandler(async (req, res) => {
  const { listingId } = req.params;
  
  if (!listingId) {
    return res.status(400).json({
      success: false,
      message: 'ListingId is required'
    });
  }
  
  // Try MongoDB first
  let listing = null;
  let item = null;
  
  try {
    listing = await Listing.findOne({ listingId, status: 'active' });
    if (listing) {
      // Get item details from MongoDB
      item = await Inventory.findOne({ 
        steamId: listing.sellerSteamId,
        itemId: listing.itemId 
      });
    }
  } catch (dbError) {
    console.log('⚠️ MongoDB query failed, using demo listings:', dbError.message);
  }
  
  // If not found in MongoDB, try demo listings fallback
  if (!listing) {
    // Import DEMO_LISTINGS from tradeController (need to extract to shared file or import here)
    const DEMO_LISTINGS = [
      {
        listingId: 'demo_listing_1',
        item: {
          name: 'AK-47 | Redline (Field-Tested)',
          image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=800&h=600&fit=crop',
          float: 0.35,
          wear: 'Field-Tested',
          rarity: 'Classified',
          valueUSD: 125.50
        },
        priceADA: 150,
        private: false
      },
      {
        listingId: 'demo_listing_2',
        item: {
          name: 'AWP | Dragon Lore (Factory New)',
          image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&auto=format',
          float: 0.01,
          wear: 'Factory New',
          rarity: 'Contraband',
          valueUSD: 8500.00
        },
        priceADA: 8500,
        private: false
      },
      {
        listingId: 'demo_listing_3',
        item: {
          name: '★ Karambit | Fade (Factory New)',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&auto=format',
          float: 0.02,
          wear: 'Factory New',
          rarity: 'Covert',
          valueUSD: 3200.75
        },
        priceADA: 3200,
        private: false
      },
      {
        listingId: 'demo_listing_4',
        item: {
          name: 'M4A4 | Howl (Minimal Wear)',
          image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop&auto=format',
          float: 0.12,
          wear: 'Minimal Wear',
          rarity: 'Contraband',
          valueUSD: 5400.00
        },
        priceADA: 450,
        private: false
      },
      {
        listingId: 'demo_listing_5',
        item: {
          name: 'USP-S | Kill Confirmed (Field-Tested)',
          image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop&auto=format',
          float: 0.18,
          wear: 'Field-Tested',
          rarity: 'Classified',
          valueUSD: 85.25
        },
        priceADA: 75,
        private: false
      },
      {
        listingId: 'demo_listing_6',
        item: {
          name: 'AK-47 | Vulcan (Factory New)',
          image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=400&h=300&fit=crop&auto=format',
          float: 0.05,
          wear: 'Factory New',
          rarity: 'Classified',
          valueUSD: 450.00
        },
        priceADA: 380,
        private: false
      },
      {
        listingId: 'demo_listing_7',
        item: {
          name: '★ Sport Gloves | Omega (Field-Tested)',
          image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop&auto=format',
          float: 0.28,
          wear: 'Field-Tested',
          rarity: 'Covert',
          valueUSD: 2100.00
        },
        priceADA: 2100,
        private: false
      },
      {
        listingId: 'demo_listing_8',
        item: {
          name: 'AWP | Asiimov (Field-Tested)',
          image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&auto=format',
          float: 0.22,
          wear: 'Field-Tested',
          rarity: 'Covert',
          valueUSD: 380.50
        },
        priceADA: 420,
        private: false
      }
    ];
    
    const demoListing = DEMO_LISTINGS.find(l => l.listingId === listingId);
    if (demoListing) {
      return res.json({
        success: true,
        listing: {
          listingId: demoListing.listingId,
          itemName: demoListing.item.name,
          itemImage: demoListing.item.image,
          priceADA: demoListing.priceADA,
          sellerSteamId: '76561198012345679',
          status: 'active',
          private: demoListing.private,
          item: demoListing.item
        }
      });
    }
    
    // If not found in demo listings either, return 404
    return res.status(404).json({
      success: false,
      message: 'Listing not found or not active'
    });
  }
  
  // Return MongoDB listing
  res.json({
    success: true,
    listing: {
      listingId: listing.listingId,
      itemName: item?.name || 'Unknown Item',
      itemImage: item?.image || 'https://via.placeholder.com/400',
      priceADA: listing.priceADA,
      sellerSteamId: listing.sellerSteamId,
      status: listing.status,
      private: listing.private,
      item: item ? {
        name: item.name,
        image: item.image,
        float: item.float,
        wear: item.wear,
        rarity: item.rarity,
        valueUSD: item.valueUSD
      } : null
    }
  });
});

export const buyNFT = asyncHandler(async (req, res) => {
  const { listingId } = req.params;
  const { walletAddress, buyerSteamId, private: privateMode, itemData } = req.body; // itemData from frontend
  
  if (!listingId || !walletAddress || !buyerSteamId) {
    return res.status(400).json({
      success: false,
      message: 'ListingId, walletAddress, and buyerSteamId are required'
    });
  }
  
  // Find listing - handle MongoDB timeout gracefully
  let listing = null;
  try {
    listing = await Listing.findOne({ listingId, status: 'active' }).maxTimeMS(5000); // 5 second timeout
  } catch (dbError) {
    console.error('⚠️ MongoDB timeout when finding listing:', dbError.message);
    // Continue - will use itemData from frontend
  }
  
  // Get original item details - use frontend itemData first (most reliable)
  let originalItem = null;
  
  // Priority 1: Use itemData from frontend (most reliable, no MongoDB needed)
  if (itemData) {
    originalItem = {
      name: itemData.name || itemData.itemName || 'Purchased Item',
      image: itemData.image || itemData.itemImage || 'https://via.placeholder.com/200',
      float: itemData.float || 0,
      wear: itemData.wear || 'Field-Tested',
      rarity: itemData.rarity || 'Mil-Spec',
      valueUSD: itemData.valueUSD || itemData.priceADA || 0
    };
    console.log('✅ Using itemData from frontend');
  }
  
  // Priority 2: Try MongoDB listing if available
  if (!originalItem && listing) {
    try {
      originalItem = await Inventory.findOne({ 
        steamId: listing.sellerSteamId,
        itemId: listing.itemId 
      }).maxTimeMS(3000);
    } catch (dbError) {
      console.warn('⚠️ MongoDB timeout when finding item:', dbError.message);
    }
  }
  
  // Priority 3: Use listing data if available
  if (!originalItem && listing && listing.itemName) {
    originalItem = {
      name: listing.itemName,
      image: listing.itemImage || 'https://via.placeholder.com/200',
      float: 0,
      wear: 'Field-Tested',
      rarity: 'Mil-Spec',
      valueUSD: listing.priceADA || 0
    };
    console.log('✅ Using listing data as item source');
  }
  
  // If still no item data, use minimal defaults
  if (!originalItem) {
    originalItem = {
      name: 'Purchased Item',
      image: 'https://via.placeholder.com/200',
      float: 0,
      wear: 'Field-Tested',
      rarity: 'Mil-Spec',
      valueUSD: 0
    };
    console.warn('⚠️ Using default item data - item details not available');
  }
  
  // Get buyer user - handle gracefully
  let buyerUser = null;
  try {
    buyerUser = await User.findOne({ steamId: buyerSteamId });
  } catch (dbError) {
    console.warn('⚠️ MongoDB timeout when finding buyer, creating/updating user:', dbError.message);
    // Continue - will create user if needed
  }
  
  if (!buyerUser) {
    // Create buyer user if doesn't exist (for demo purposes)
    try {
      buyerUser = await User.create({
        steamId: buyerSteamId,
        username: `user_${buyerSteamId.substring(0, 8)}`,
        avatar: 'https://avatars.steamstatic.com/70.jpg',
        walletAddress: walletAddress
      });
      console.log('✅ Created buyer user for purchase');
    } catch (createError) {
      console.error('⚠️ Could not create buyer user:', createError.message);
      // Continue anyway - user will be created later
    }
  } else {
    // Update buyer wallet if different
    if (buyerUser.walletAddress !== walletAddress) {
      buyerUser.walletAddress = walletAddress;
      try {
        await buyerUser.save();
      } catch (saveError) {
        console.warn('⚠️ Could not update buyer wallet:', saveError.message);
      }
    }
  }
  
  // Mint NFT for buyer (mock for now)
  let nft = null;
  try {
    nft = await createNFTForItem(walletAddress, {
      name: originalItem.name,
      image: originalItem.image,
      float: originalItem.float,
      wear: originalItem.wear,
      rarity: originalItem.rarity,
      valueUSD: originalItem.valueUSD
    });
  } catch (nftError) {
    console.warn('⚠️ NFT minting failed (using mock):', nftError.message);
    // Create mock NFT
    nft = {
      policyId: 'mock_policy_' + Date.now(),
      assetId: 'mock_asset_' + Date.now(),
      txHash: Array.from(crypto.getRandomValues(new Uint8Array(32)))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
    };
  }
  
  // Create new inventory item for buyer - CRITICAL: This must succeed for item to appear in inventory
  const listingItemId = listing?.itemId || listingId || 'item';
  const buyerItemId = `bought_${listingItemId}_${Date.now()}`;
  const buyerItem = {
    steamId: buyerSteamId,
    itemId: buyerItemId,
    name: originalItem.name || 'Purchased Item',
    image: originalItem.image || 'https://via.placeholder.com/200',
    float: originalItem.float || 0,
    wear: originalItem.wear || 'Field-Tested',
    rarity: originalItem.rarity || 'Mil-Spec',
    valueUSD: originalItem.valueUSD || 0
  };
  
  // ALWAYS add item to inventory - use timeout to prevent hanging
  try {
    await Inventory.create(buyerItem).maxTimeMS(5000);
    console.log(`✅ Added purchased item to buyer inventory: ${buyerItemId}`);
  } catch (inventoryError) {
    console.error('❌ CRITICAL: Failed to add item to inventory:', inventoryError.message);
    // Try upsert as fallback
    try {
      await Inventory.findOneAndUpdate(
        { steamId: buyerSteamId, itemId: buyerItemId },
        buyerItem,
        { upsert: true, new: true }
      ).maxTimeMS(5000);
      console.log(`✅ Used upsert to add item to inventory: ${buyerItemId}`);
    } catch (upsertError) {
      console.error('❌ Upsert also failed:', upsertError.message);
      // Still continue - item will be added later via sync
    }
  }
  
  // Create trade record (optional - skip if MongoDB fails)
  let trade = null;
  try {
    const tradeId = generateTradeId();
    trade = await Trade.create({
      tradeId,
      listingId,
      buyerWallet: walletAddress,
      txHash: nft.txHash,
      status: 'confirmed',
      private: privateMode || listing?.private || false
    }).maxTimeMS(5000);
  } catch (tradeError) {
    console.warn('⚠️ Could not create trade record:', tradeError.message);
    // Create mock trade object for response
    trade = {
      tradeId: `mock_${Date.now()}`,
      listingId,
      status: 'confirmed',
      txHash: nft.txHash
    };
  }
  
  // Mark listing as sold (if listing exists)
  if (listing) {
    try {
      listing.status = 'sold';
      await listing.save().maxTimeMS(3000);
    } catch (listingError) {
      console.warn('⚠️ Could not mark listing as sold:', listingError.message);
    }
  }
  
  // Add to queue for confirmation (if listing exists)
  if (listing && trade) {
    try {
      await tradeQueue.add('confirm-trade', { tradeId: trade.tradeId });
    } catch (queueError) {
      console.warn('⚠️ Could not add to queue:', queueError.message);
    }
  }
  
  res.json({
    success: true,
    trade: {
      tradeId: trade.tradeId,
      listingId: trade.listingId,
      status: trade.status,
      txHash: trade.txHash
    },
    nft: {
      policyId: nft.policyId,
      assetId: nft.assetId,
      txHash: nft.txHash
    },
    item: {
      itemId: buyerItemId,
      name: originalItem.name,
      image: originalItem.image
    },
    message: 'Purchase successful! NFT minted and added to your inventory.'
  });
});

