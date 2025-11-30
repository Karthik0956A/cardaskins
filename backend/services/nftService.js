import { mintNFT } from './blockfrostService.js';
import { v4 as uuidv4 } from 'uuid';

export const createNFTForItem = async (walletAddress, itemData) => {
  const metadata = {
    name: itemData.name,
    image: itemData.image,
    attributes: [
      { trait_type: 'Float', value: itemData.float },
      { trait_type: 'Wear', value: itemData.wear },
      { trait_type: 'Rarity', value: itemData.rarity },
      { trait_type: 'Value USD', value: itemData.valueUSD }
    ]
  };
  
  const nft = await mintNFT(walletAddress, metadata);
  return nft;
};

export const generateListingId = () => {
  return `listing_${uuidv4()}`;
};

export const generateTradeId = () => {
  return `trade_${uuidv4()}`;
};

