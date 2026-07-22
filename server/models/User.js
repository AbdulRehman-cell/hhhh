const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    trim: true,
    unique: true,
    index: true
  },
  bio: {
    type: String,
    trim: true,
    default: '',
    maxLength: [500, 'Bio cannot exceed 500 characters']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [18, 'Must be at least 18 years old'],
    max: [120, 'Age must be realistic']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  isAdmin: {
    type: Boolean,
    default: false
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('User', userSchema);