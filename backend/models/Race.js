const mongoose = require('mongoose');

const raceSchema = new mongoose.Schema({
  round: {
    type: Number,
    required: [true, 'Race round is required'],
    unique: true
  },
  name: {
    type: String,
    required: [true, 'Race name is required'],
    trim: true
  },
  circuit: {
    type: String,
    required: [true, 'Circuit name is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Race date is required']
  },
  laps: {
    type: Number
  },
  length: {
    type: String, // e.g., "5.412 km"
    trim: true
  },
  distance: {
    type: String, // e.g., "308.238 km"
    trim: true
  },
  lapRecord: {
    type: String, // e.g., "1:31.447 - Pedro de la Rosa (2005)"
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Upcoming', 'Completed'],
    default: 'Upcoming'
  },
  winner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Race', raceSchema);
