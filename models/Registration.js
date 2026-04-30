
const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose').default ||require('passport-local-mongoose');


const registrationSchema = new mongoose.Schema({
  fullname: {
    type: String,
    trim: true,
    unique:true
  },
  email: {
    type: String,
    trim: true,
    unique:true,
    required: true
  },
  role: {
    type: String,
    trim: true,
    required:true,
    enum: ['admin','salesattendant','stockmanager']
  },
// password:{
//     type: String,
//     trim: true,
//     unique:true
// },
// nin:{
//     type: String,
//     trim:true,
//     unique:true
// },
});
registrationSchema.plugin(passportLocalMongoose,{
  usernameField:'email'
})
module.exports = mongoose.model('Registration', registrationSchema);


