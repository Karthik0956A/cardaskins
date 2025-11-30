import { asyncHandler } from '../middlewares/errorHandler.js';

export const getMemes = asyncHandler(async (req, res) => {
  const memes = [
    {
      id: 1,
      title: "ADA Whale",
      image: "🐋",
      text: "I only invest what I can afford to lose... said no Cardano whale ever",
      sound: "whale"
    },
    {
      id: 2,
      title: "Wen Mint?",
      image: "⏰",
      text: "Wen mint? Soon™ - Cardano Dev (probably)",
      sound: "clock"
    },
    {
      id: 3,
      title: "Gaming on Cardano",
      image: "🎮",
      text: "CS:GO skins on Cardano? Why not? It's cheaper than gas fees!",
      sound: "game"
    },
    {
      id: 4,
      title: "Staking",
      image: "📈",
      text: "Staking ADA while trading skins? Now that's efficiency!",
      sound: "success"
    },
    {
      id: 5,
      title: "Cardano Speed",
      image: "⚡",
      text: "Cardano transactions are so fast, they're lightning quick!",
      sound: "zap"
    },
    {
      id: 6,
      title: "NFT Life",
      image: "🎨",
      text: "My CS:GO skin NFT is worth more than my car... it's a digital car",
      sound: "fanfare"
    },
    {
      id: 7,
      title: "Cardano Community",
      image: "👥",
      text: "Cardano community: Building the future, one meme at a time",
      sound: "applause"
    },
    {
      id: 8,
      title: "DEX Trading",
      image: "💎",
      text: "Diamond hands? Try diamond skins on Cardano",
      sound: "ding"
    },
    {
      id: 9,
      title: "Blockchain Gaming",
      image: "🕹️",
      text: "Gaming on blockchain? Cardano makes it actually playable!",
      sound: "coin"
    },
    {
      id: 10,
      title: "Ecosystem",
      image: "🌳",
      text: "Cardano ecosystem growing so fast, even the trees are impressed",
      sound: "grow"
    },
    {
      id: 11,
      title: "Smart Contracts",
      image: "📜",
      text: "Plutus smart contracts: Where CS:GO skins meet pure logic",
      sound: "magic"
    }
  ];
  
  res.json({
    success: true,
    memes
  });
});

