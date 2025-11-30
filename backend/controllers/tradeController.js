import Trade from '../models/Trade.js';
import Listing from '../models/Listing.js';
import Inventory from '../models/Inventory.js';
import { generateTradeId } from '../services/nftService.js';
import { tradeQueue } from '../utils/queue.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

export const buyItem = asyncHandler(async (req, res) => {
  const { listingId, buyerWallet } = req.body;
  
  if (!listingId || !buyerWallet) {
    return res.status(400).json({
      success: false,
      message: 'ListingId and buyerWallet are required'
    });
  }
  
  const listing = await Listing.findOne({ listingId, status: 'active' });
  if (!listing) {
    return res.status(404).json({
      success: false,
      message: 'Listing not found or not active'
    });
  }
  
  // Create trade
  const tradeId = generateTradeId();
  const trade = await Trade.create({
    tradeId,
    listingId,
    buyerWallet,
    status: 'pending',
    private: listing.private
  });
  
  // Add to queue for confirmation
  await tradeQueue.add('confirm-trade', { tradeId });
  
  res.json({
    success: true,
    trade: {
      tradeId: trade.tradeId,
      listingId: trade.listingId,
      status: trade.status
    },
    message: 'Trade submitted, awaiting confirmation'
  });
});

// Demo listings fallback (used when MongoDB is not available)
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

export const getMarketplace = asyncHandler(async (req, res) => {
  // SIMPLE: Always return demo listings, no MongoDB complexity
  console.log('📦 Returning demo listings');
  return res.json({
    success: true,
    listings: DEMO_LISTINGS,
    pagination: {
      page: 1,
      limit: 20,
      total: DEMO_LISTINGS.length,
      pages: 1
    }
  });
});

export const createTrade = asyncHandler(async (req, res) => {
  const { listingId, buyerWallet } = req.body;
  
  if (!listingId || !buyerWallet) {
    return res.status(400).json({
      success: false,
      message: 'ListingId and buyerWallet are required'
    });
  }
  
  const listing = await Listing.findOne({ listingId, status: 'active' });
  if (!listing) {
    return res.status(404).json({
      success: false,
      message: 'Listing not found or not active'
    });
  }
  
  const tradeId = generateTradeId();
  const trade = await Trade.create({
    tradeId,
    listingId,
    buyerWallet,
    status: 'pending',
    private: listing.private,
  });
  
  await tradeQueue.add('confirm-trade', { tradeId });
  
  res.json({
    success: true,
    trade: {
      tradeId: trade.tradeId,
      listingId: trade.listingId,
      status: trade.status,
    }
  });
});

export const getTrade = asyncHandler(async (req, res) => {
  const { tradeId } = req.params;
  
  const trade = await Trade.findOne({ tradeId });
  if (!trade) {
    return res.status(404).json({
      success: false,
      message: 'Trade not found'
    });
  }
  
  const listing = await Listing.findOne({ listingId: trade.listingId });
  
  res.json({
    success: true,
    trade: {
      tradeId: trade.tradeId,
      listingId: trade.listingId,
      buyerWallet: trade.buyerWallet,
      txHash: trade.txHash,
      status: trade.status,
      private: trade.private,
      zkProof: trade.zkProof,
      listing: listing ? {
        priceADA: listing.priceADA,
        itemId: listing.itemId
      } : null,
      createdAt: trade.createdAt,
      updatedAt: trade.updatedAt
    }
  });
});

export const getMyTrades = asyncHandler(async (req, res) => {
  const { walletAddress } = req.query;
  
  if (!walletAddress) {
    return res.status(400).json({
      success: false,
      message: 'walletAddress is required'
    });
  }
  
  const trades = await Trade.find({ buyerWallet: walletAddress })
    .sort({ createdAt: -1 })
    .limit(50);
  
  const tradesWithListings = await Promise.all(
    trades.map(async (trade) => {
      const listing = await Listing.findOne({ listingId: trade.listingId });
      return {
        tradeId: trade.tradeId,
        listingId: trade.listingId,
        status: trade.status,
        priceADA: listing?.priceADA,
        createdAt: trade.createdAt
      };
    })
  );
  
  res.json({
    success: true,
    trades: tradesWithListings
  });
});

