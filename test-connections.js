// Test MongoDB and Redis Connections
import mongoose from 'mongoose';
import { createClient } from 'redis';
import config from './backend/config.js';

console.log('\n🔍 Testing Connections...\n');

// Test MongoDB
console.log('1. Testing MongoDB Connection...');
try {
  await mongoose.connect(config.mongo.uri);
  console.log('   ✅ MongoDB: CONNECTED');
  console.log(`   📍 Database: ${mongoose.connection.name}`);
  console.log(`   🌐 Host: ${mongoose.connection.host}`);
  
  // Test a simple query
  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log(`   📊 Collections: ${collections.length} found`);
  
  await mongoose.disconnect();
  console.log('   ✅ MongoDB test passed!\n');
} catch (error) {
  console.error('   ❌ MongoDB: FAILED');
  console.error(`   Error: ${error.message}\n`);
}

// Test Redis
console.log('2. Testing Redis Connection...');
try {
  const redisClient = createClient({
    socket: {
      host: config.redis.host,
      port: config.redis.port
    },
    password: config.redis.password || undefined
  });
  
  redisClient.on('error', (err) => {
    console.error('   ❌ Redis: FAILED');
    console.error(`   Error: ${err.message}`);
  });
  
  await redisClient.connect();
  console.log('   ✅ Redis: CONNECTED');
  console.log(`   📍 Host: ${config.redis.host}:${config.redis.port}`);
  
  // Test a simple command
  await redisClient.set('test-key', 'test-value');
  const value = await redisClient.get('test-key');
  await redisClient.del('test-key');
  
  if (value === 'test-value') {
    console.log('   ✅ Redis read/write test passed!');
  }
  
  await redisClient.quit();
  console.log('   ✅ Redis test passed!\n');
} catch (error) {
  console.error('   ❌ Redis: FAILED');
  console.error(`   Error: ${error.message}\n`);
}

console.log('✅ Connection tests complete!\n');
process.exit(0);

