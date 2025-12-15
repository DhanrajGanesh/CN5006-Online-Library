const mongoose = require('mongoose');

// Describe the shape of a "book"
const BookSchema = new mongoose.Schema({
  booktitle: {
    type: String,
    required: true
  },
  PubYear: Number,
  author: String,
  Topic: String,
  formate: String 
});

// Create and export the model
module.exports = mongoose.model('bookmodel', BookSchema, 'BookCollection2');
