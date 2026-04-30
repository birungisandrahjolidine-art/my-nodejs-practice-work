const mongoose = require('mongoose');

const StockSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true
  },
  quantity: {
    type: Number
  },
  supplierName: {
    type: String,
    trim: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  paymentMethod: {
    type: String,
    trim: true
  },
  unitPrice: {
    type: Number
  },
  sellingPrice: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('Stock', StockSchema);