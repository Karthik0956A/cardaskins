import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT || 3001,
  env: process.env.NODE_ENV || 'development',
  mongo: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/cardaskins'
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || null
  },
  blockfrost: {
    projectId: process.env.BLOCKFROST_PROJECT_ID,
    network: process.env.BLOCKFROST_NETWORK || 'preprod'
  },
  frontendUrl: process.env.FRONTEND_URL || (process.env.NODE_ENV === 'production' ? '*' : 'http://localhost:5173'),
  mockSteamUrl: process.env.MOCK_STEAM_URL || (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3002')
};

