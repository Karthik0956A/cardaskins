import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  steamId: {
    type: String,
    required: true,
    index: true
  },
  itemId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  float: {
    type: Number,
    default: 0.0
  },
  wear: {
    type: String,
    enum: ['Factory New', 'Minimal Wear', 'Field-Tested', 'Well-Worn', 'Battle-Scarred'],
    default: 'Field-Tested'
  },
  rarity: {
    type: String,
    enum: ['Consumer Grade', 'Industrial Grade', 'Mil-Spec', 'Restricted', 'Classified', 'Covert', 'Contraband'],
    default: 'Mil-Spec'
  },
  valueUSD: {
    type: Number,
    required: true,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

inventorySchema.index({ steamId: 1, itemId: 1 });

export default mongoose.model('Inventory', inventorySchema);

