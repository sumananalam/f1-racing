const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Driver name is required'],
    trim: true
  },
  number: {
    type: Number,
    required: [true, 'Driver number is required'],
    unique: true
  },
  code: {
    type: String,
    required: [true, 'Driver 3-letter code is required'],
    uppercase: true,
    trim: true,
    minlength: 3,
    maxlength: 3
  },
  nationality: {
    type: String,
    trim: true
  },
  dob: {
    type: Date
  },
  bio: {
    type: String,
    trim: true
  },
  points: {
    type: Number,
    default: 0
  },
  podiums: {
    type: Number,
    default: 0
  },
  wins: {
    type: Number,
    default: 0
  },
  championships: {
    type: Number,
    default: 0
  },
  team: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team',
    required: [true, 'Driver must belong to a team']
  },
  image: {
    type: String,
    default: '' // URL or SVG code
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Driver', driverSchema);
