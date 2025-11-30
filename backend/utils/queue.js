import { Queue } from 'bullmq';
import config from '../config.js';

let tradeQueue = null;

try {
  tradeQueue = new Queue('trade-confirmation', {
    connection: {
      host: config.redis.host,
      port: config.redis.port,
      password: config.redis.password || undefined
    },
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000
      }
    }
  });
  
  // Handle queue errors gracefully
  tradeQueue.on('error', (error) => {
    console.warn('⚠️ Trade queue error (Redis may not be available):', error.message);
  });
} catch (error) {
  console.warn('⚠️ Trade queue not initialized (Redis unavailable):', error.message);
  // Create a mock queue object for graceful degradation
  tradeQueue = {
    add: async () => {
      console.warn('⚠️ Queue.add() called but Redis is not available. Using mock queue.');
      return { id: 'mock-job-id' };
    },
    isMock: true
  };
}

export { tradeQueue };
export default tradeQueue;

