import mongoose from 'mongoose';
import config from './config.js';

export const connectDB = async () => {
  try {
    await mongoose.connect(config.mongo.uri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.warn('⚠️ MongoDB connection failed (server will continue with limited functionality):', error.message);
    console.warn('💡 To enable full features, start MongoDB: mongod (or start MongoDB service)');
    // Don't exit - allow server to start without MongoDB for development
  }
};

export default mongoose.connection;

