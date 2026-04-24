
const express = require('express')
const router = express.Router();
const Registration = require('../models/Registration');

router.get('/index',(req,res)=>{
    res.render('index')
})
router.post('/index',(req,res) =>{
    console.log(req.body)
})
 
router.get('/sign',(req,res) =>{
res.render('signup')
})
router.post('/sign', async(req,res) =>{
    try {
      const{fullname,email,password,nin} = req.body ;
    //   if user already exists
    let existingUser = await Registration.findOne({email:email.toLowerCase()})
    if(existingUser){
        return res.render('signup',{error:'Email is already registered'})
    }
     // const create new user
     const newUser = new Registration({
        fullname,
        email: email.toLowerCase(),
        password,
        nin: nin.toUpperCase(),
     })
     console.log(newUser)
     await newUser.save();
     res.redirect('/')
    } catch (error) {
        console.error(error)
        
    }
});
module.exports = router