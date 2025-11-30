import { Worker } from 'bullmq';
import Trade from '../models/Trade.js';
import Listing from '../models/Listing.js';
import config from '../config.js';

let worker = null;

try {
  worker = new Worker(
    'trade-confirmation',
    async (job) => {
      const { tradeId } = job.data;
      
      console.log(`Processing trade confirmation: ${tradeId}`);
      
      // Simulate escrow confirmation delay
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Update trade status
      const trade = await Trade.findOne({ tradeId });
      if (trade) {
        trade.status = 'confirmed';
        trade.txHash = `0x${Math.random().toString(16).substr(2, 64)}`;
        await trade.save();
        
        // Update listing status
        const listing = await Listing.findOne({ listingId: trade.listingId });
        if (listing) {
          listing.status = 'sold';
          await listing.save();
        }
      }
      
      return { success: true, tradeId, status: 'confirmed' };
    },
    {
      connection: {
        host: config.redis.host,
        port: config.redis.port,
        password: config.redis.password || undefined
      },
      concurrency: 5
    }
  );

  worker.on('completed', (job) => {
    console.log(`✅ Trade confirmed: ${job.id}`);
  });

  worker.on('failed', (job, err) => {
    console.error(`❌ Trade confirmation failed: ${job.id}`, err);
  });

  worker.on('error', (err) => {
    console.warn('⚠️ Trade worker error (Redis may not be available):', err.message);
  });

  console.log('✅ Trade confirmation worker started');
} catch (error) {
  console.warn('⚠️ Trade worker not started (Redis unavailable):', error.message);
}

export default worker;

