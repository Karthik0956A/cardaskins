import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  listingId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  sellerSteamId: {
    type: String,
    required: true,
    index: true
  },
  nftPolicyId: {
    type: String,
    default: null
  },
  nftAsset: {
    type: String,
    default: null
  },
  priceADA: {
    type: Number,
    required: true
  },
  private: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'cancelled', 'pending'],
    default: 'active',
    index: true
  },
  itemId: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

listingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Listing', listingSchema);

