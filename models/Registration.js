
const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  fullname: {
    type: String,
    trim: true,
    unique:true
  },
  email: {
    type: String,
    trim: true,
    unique:true
  },
password:{
    type: String,
    trim: true,
    unique:true
},
nin:{
    type: String,
    trim:true,
    unique:true
},
});

module.exports = mongoose.model('Registration', registrationSchema);


