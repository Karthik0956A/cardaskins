import { createClient } from 'redis';
import config from '../config.js';

const redisClient = createClient({
  socket: {
    host: config.redis.host,
    port: config.redis.port
  },
  password: config.redis.password || undefined
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));
redisClient.on('connect', () => console.log('✅ Redis connected'));

// Connect on module load - gracefully handle failures
redisClient.connect().catch(err => {
  console.warn('⚠️ Redis connection failed (queue features will be limited):', err.message);
  console.warn('💡 To enable queue features, start Redis: redis-server (or use Docker: docker run -d -p 6379:6379 redis)');
});

export default redisClient;

