const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  abstract: {
    type: String,
    required: true
  },
  systemDefinition: {
    type: String,
    required: true
  },
  structuralAnalysis: {
    type: String,
    required: true
  },
  historicalContext: {
    type: String,
    required: true
  },
  evidenceData: {
    type: String,
    required: true
  },
  conclusion: {
    type: String,
    required: true
  },
  references: [{
    type: String
  }],
  category: {
    type: String,
    enum: ['Social Structures', 'Historical Structures', 'Theory & Frameworks', 'Deep Reports'],
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    default: Date.now
  },
  readTime: {
    type: Number,
    default: 10
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Article', articleSchema);
