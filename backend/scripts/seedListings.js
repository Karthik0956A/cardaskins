import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Listing from '../models/Listing.js';
import Inventory from '../models/Inventory.js';
import User from '../models/User.js';
import config from '../config.js';

dotenv.config();

// Use real item IDs from mock Steam service and create demo sellers with different Steam IDs
const demoListings = [
  {
    listingId: 'demo_listing_1',
    sellerSteamId: '76561198012345679', // Demo seller 1
    itemId: 'AK-47_REDLINE',
    priceADA: 150,
    hydraMode: false,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_2',
    sellerSteamId: '76561198012345679', // Demo seller 1
    itemId: 'AWP_DRAGONLORE',
    priceADA: 8500,
    hydraMode: true,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_3',
    sellerSteamId: '76561198012345680', // Demo seller 2
    itemId: 'KNIFE_FADE',
    priceADA: 3200,
    hydraMode: false,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_4',
    sellerSteamId: '76561198012345680', // Demo seller 2
    itemId: 'M4A4_HOWL',
    priceADA: 450,
    hydraMode: false,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_5',
    sellerSteamId: '76561198012345681', // Demo seller 3
    itemId: 'USP_KILL',
    priceADA: 75,
    hydraMode: true,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_6',
    sellerSteamId: '76561198012345679', // Demo seller 1
    itemId: 'AK_VULCAN',
    priceADA: 380,
    hydraMode: false,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_7',
    sellerSteamId: '76561198012345682', // Demo seller 4
    itemId: 'GLOVES_SPORT',
    priceADA: 2100,
    hydraMode: true,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  },
  {
    listingId: 'demo_listing_8',
    sellerSteamId: '76561198012345682', // Demo seller 4
    itemId: 'AWP_ASIIMOV',
    priceADA: 420,
    hydraMode: false,
    private: false,
    status: 'active',
    nftPolicyId: null,
    nftAsset: null
  }
];

// Use real item IDs from mock Steam service - items will be synced from mock Steam API
// These are demo items for demo sellers (different from the real user's steamId)
const demoItems = [
  {
    steamId: '76561198012345679', // Demo seller 1
    itemId: 'AK-47_REDLINE',
    name: 'AK-47 | Redline (Field-Tested)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.35,
    wear: 'Field-Tested',
    rarity: 'Classified',
    valueUSD: 125.50
  },
  {
    steamId: '76561198012345679', // Demo seller 1
    itemId: 'AWP_DRAGONLORE',
    name: 'AWP | Dragon Lore (Factory New)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.01,
    wear: 'Factory New',
    rarity: 'Contraband',
    valueUSD: 8500.00
  },
  {
    steamId: '76561198012345680', // Demo seller 2
    itemId: 'KNIFE_FADE',
    name: '★ Karambit | Fade (Factory New)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.02,
    wear: 'Factory New',
    rarity: 'Covert',
    valueUSD: 3200.75
  },
  {
    steamId: '76561198012345680', // Demo seller 2
    itemId: 'M4A4_HOWL',
    name: 'M4A4 | Howl (Minimal Wear)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.12,
    wear: 'Minimal Wear',
    rarity: 'Contraband',
    valueUSD: 5400.00
  },
  {
    steamId: '76561198012345681', // Demo seller 3
    itemId: 'USP_KILL',
    name: 'USP-S | Kill Confirmed (Field-Tested)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.18,
    wear: 'Field-Tested',
    rarity: 'Classified',
    valueUSD: 85.25
  },
  {
    steamId: '76561198012345679', // Demo seller 1
    itemId: 'AK_VULCAN',
    name: 'AK-47 | Vulcan (Factory New)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.05,
    wear: 'Factory New',
    rarity: 'Classified',
    valueUSD: 450.00
  },
  {
    steamId: '76561198012345682', // Demo seller 4
    itemId: 'GLOVES_SPORT',
    name: '★ Sport Gloves | Omega (Field-Tested)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.28,
    wear: 'Field-Tested',
    rarity: 'Covert',
    valueUSD: 2100.00
  },
  {
    steamId: '76561198012345682', // Demo seller 4
    itemId: 'AWP_ASIIMOV',
    name: 'AWP | Asiimov (Field-Tested)',
    image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
    float: 0.22,
    wear: 'Field-Tested',
    rarity: 'Covert',
    valueUSD: 380.50
  }
];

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

const seedListings = async () => {
  try {
    console.log('🌱 Seeding demo listings...');
    
    // Connect to MongoDB
    await mongoose.connect(config.mongo.uri);
    console.log('✅ Connected to MongoDB');

    // Create demo users
    for (const userData of demoUsers) {
      await User.findOneAndUpdate(
        { steamId: userData.steamId },
        userData,
        { upsert: true, new: true }
      );
    }
    console.log('✅ Demo users created/updated');

    // Create demo inventory items
    for (const itemData of demoItems) {
      await Inventory.findOneAndUpdate(
        { itemId: itemData.itemId },
        itemData,
        { upsert: true, new: true }
      );
    }
    console.log('✅ Demo inventory items created/updated');

    // Create demo listings
    for (const listingData of demoListings) {
      await Listing.findOneAndUpdate(
        { listingId: listingData.listingId },
        listingData,
        { upsert: true, new: true }
      );
    }
    console.log('✅ Demo listings created/updated');

    console.log('\n🎉 Seeding completed successfully!');
    console.log(`   - ${demoUsers.length} demo users`);
    console.log(`   - ${demoItems.length} demo items`);
    console.log(`   - ${demoListings.length} demo listings`);
    console.log('\n✅ Marketplace listings are now available!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding:', error);
    process.exit(1);
  }
};

seedListings();

