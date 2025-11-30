import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  steamId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  avatar: {
    type: String,
    required: true
  },
  walletAddress: {
    type: String,
    default: null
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

userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for walletAddr (for spec compatibility - returns walletAddress)
userSchema.virtual('walletAddr').get(function() {
  return this.walletAddress;
});

userSchema.set('toJSON', { virtuals: true });

export default mongoose.model('User', userSchema);

