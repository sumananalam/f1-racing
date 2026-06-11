const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'News title is required'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'News content is required'],
    trim: true
  },
  summary: {
    type: String,
    trim: true
  },
  author: {
    type: String,
    default: 'F1 Editorial',
    trim: true
  },
  image: {
    type: String,
    default: '' // URL or SVG representation
  },
  publishedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('News', newsSchema);
