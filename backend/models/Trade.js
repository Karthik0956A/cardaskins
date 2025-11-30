import mongoose from 'mongoose';

const tradeSchema = new mongoose.Schema({
  tradeId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  listingId: {
    type: String,
    required: true,
    index: true
  },
  buyerWallet: {
    type: String,
    required: true
  },
  txHash: {
    type: String,
    default: null
  },
  private: {
    type: Boolean,
    default: false
  },
  zkProof: {
    proof: String,
    valid: Boolean,
    hidden_fields: [String],
    trade_hash: String
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'failed'],
    default: 'pending',
    index: true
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

tradeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Trade', tradeSchema);

