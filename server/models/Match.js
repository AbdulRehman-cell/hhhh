const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema(
  {
    userOne: {
      type: String,
      required: [true, 'User ID is required'],
      trim: true,
      index: true
    },
    userTwo: {
      type: String,
      required: [true, 'Target User ID is required'],
      trim: true,
      index: true
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'blocked'],
      default: 'pending',
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate matches between same pair regardless of order
matchSchema.index({ userOne: 1, userTwo: 1 }, { unique: true });

module.exports = mongoose.model('Match', matchSchema);