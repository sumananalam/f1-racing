const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Team name is required'],
    unique: true,
    trim: true
  },
  principal: {
    type: String,
    required: [true, 'Team Principal is required'],
    trim: true
  },
  chassis: {
    type: String,
    trim: true
  },
  engine: {
    type: String,
    trim: true
  },
  hq: {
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
  color: {
    type: String,
    default: '#e10600' // Hex color code for branding/UI
  },
  image: {
    type: String,
    default: '' // URL or SVG code
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Team', teamSchema);
