const mongoose = require('mongoose');

const SalesSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  itemName:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stock',
    required: true
  },
  CustomerName: {
    type: String,
    trim: true,
    required: ['CustomerName is required']
  },
  PhoneNumber: {
    type: String,
    trim: true
  },
  quantity: {
    type: Number,
    required: true
  },
  unit_price: {
    type: Number,
    required: true
  },
  PaymentMethod: {
    type: String,
    required: true
  },
  attendant:{
 type: mongoose.Schema.Types.ObjectId,
 ref:'Registration'
},
});

module.exports = mongoose.model('Sales', SalesSchema);