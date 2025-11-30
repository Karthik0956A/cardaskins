// Auto-seed marketplace with demo listings if database is empty
// This runs on server startup if no listings exist

import Listing from '../models/Listing.js';
import Inventory from '../models/Inventory.js';
import User from '../models/User.js';

// Demo listings using real item IDs from mock Steam service
const demoListings = [
  {
    listingId: 'demo_listing_1',
    sellerSteamId: '76561198012345679',
    itemId: 'AK-47_REDLINE',
    priceADA: 150,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_2',
    sellerSteamId: '76561198012345679',
    itemId: 'AWP_DRAGONLORE',
    priceADA: 8500,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_3',
    sellerSteamId: '76561198012345680',
    itemId: 'KNIFE_FADE',
    priceADA: 3200,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_4',
    sellerSteamId: '76561198012345680',
    itemId: 'M4A4_HOWL',
    priceADA: 450,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_5',
    sellerSteamId: '76561198012345681',
    itemId: 'USP_KILL',
    priceADA: 75,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_6',
    sellerSteamId: '76561198012345679',
    itemId: 'AK_VULCAN',
    priceADA: 380,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_7',
    sellerSteamId: '76561198012345682',
    itemId: 'GLOVES_SPORT',
    priceADA: 2100,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_8',
    sellerSteamId: '76561198012345682',
    itemId: 'AWP_ASIIMOV',
    priceADA: 420,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  }
];

// Demo items that match the listings
const demoItems = [
  {
    steamId: '76561198012345679',
    itemId: 'AK-47_REDLINE',
    name: 'AK-47 | Redline (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=800&h=600&fit=crop',
    float: 0.35,
    wear: 'Field-Tested',
    rarity: 'Classified',
    valueUSD: 125.50
  },
  {
    steamId: '76561198012345679',
    itemId: 'AWP_DRAGONLORE',
    name: 'AWP | Dragon Lore (Factory New)',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&auto=format',
    float: 0.01,
    wear: 'Factory New',
    rarity: 'Contraband',
    valueUSD: 8500.00
  },
  {
    steamId: '76561198012345680',
    itemId: 'KNIFE_FADE',
    name: '★ Karambit | Fade (Factory New)',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&auto=format',
    float: 0.02,
    wear: 'Factory New',
    rarity: 'Covert',
    valueUSD: 3200.75
  },
  {
    steamId: '76561198012345680',
    itemId: 'M4A4_HOWL',
    name: 'M4A4 | Howl (Minimal Wear)',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop&auto=format',
    float: 0.12,
    wear: 'Minimal Wear',
    rarity: 'Contraband',
    valueUSD: 5400.00
  },
  {
    steamId: '76561198012345681',
    itemId: 'USP_KILL',
    name: 'USP-S | Kill Confirmed (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop&auto=format',
    float: 0.18,
    wear: 'Field-Tested',
    rarity: 'Classified',
    valueUSD: 85.25
  },
  {
    steamId: '76561198012345679',
    itemId: 'AK_VULCAN',
    name: 'AK-47 | Vulcan (Factory New)',
    image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=800&h=600&fit=crop',
    float: 0.05,
    wear: 'Factory New',
    rarity: 'Classified',
    valueUSD: 450.00
  },
  {
    steamId: '76561198012345682',
    itemId: 'GLOVES_SPORT',
    name: '★ Sport Gloves | Omega (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop&auto=format',
    float: 0.28,
    wear: 'Field-Tested',
    rarity: 'Covert',
    valueUSD: 2100.00
  },
  {
    steamId: '76561198012345682',
    itemId: 'AWP_ASIIMOV',
    name: 'AWP | Asiimov (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&auto=format',
    float: 0.22,
    wear: 'Field-Tested',
    rarity: 'Covert',
    valueUSD: 380.50
  }
];

// Demo users (sellers)
const demoUsers = [
  {
    steamId: '76561198012345679',
    username: 'Demo Seller 1',
    avatar: 'https://via.placeholder.com/64',
    walletAddress: 'addr1qxfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v1'
  },
  {
    steamId: '76561198012345680',
    username: 'Demo Seller 2',
    avatar: 'https://via.placeholder.com/64',
    walletAddress: 'addr1qxfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v2'
  },
  {
    steamId: '76561198012345681',
    username: 'Demo Seller 3',
    avatar: 'https://via.placeholder.com/64',
    walletAddress: 'addr1qxfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v3'
  },
  {
    steamId: '76561198012345682',
    username: 'Demo Seller 4',
    avatar: 'https://via.placeholder.com/64',
    walletAddress: 'addr1qxfxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj8p3xw8e0z4f9j5w0v4'
  }
];

export const seedMarketplaceIfEmpty = async () => {
  try {
    // Check if any listings exist
    const listingCount = await Listing.countDocuments({ status: 'active' });
    
    if (listingCount > 0) {
      console.log(`✅ Marketplace already has ${listingCount} active listings`);
      return;
    }
    
    console.log('🌱 No listings found. Seeding marketplace with demo listings...');
    
    // Create demo users
    for (const userData of demoUsers) {
      await User.findOneAndUpdate(
        { steamId: userData.steamId },
        userData,
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Created/updated ${demoUsers.length} demo users`);
    
    // Create demo inventory items
    for (const itemData of demoItems) {
      await Inventory.findOneAndUpdate(
        { steamId: itemData.steamId, itemId: itemData.itemId },
        itemData,
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Created/updated ${demoItems.length} demo items`);
    
    // Create demo listings
    for (const listingData of demoListings) {
      await Listing.findOneAndUpdate(
        { listingId: listingData.listingId },
        listingData,
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Created/updated ${demoListings.length} demo listings`);
    
    console.log('🎉 Marketplace seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding marketplace:', error.message);
    // Don't throw - allow server to start even if seeding fails
  }
};

