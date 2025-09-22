const mongoose = require('mongoose');

const hikerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  rank: {
    type: Number,
    required: true
  },
  available: {
    type: Boolean,
    default: true
  },
  first_name: {
    type: String,
    required: false
  },
  last_name: {
    type: String,
    required: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Hiker', hikerSchema);