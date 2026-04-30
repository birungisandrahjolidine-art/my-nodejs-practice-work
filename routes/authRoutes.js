
const express = require('express')
const router = express.Router();
const passport = require('passport');
const Sales = require('../models/Stock')

// importing a models
const Registration = require('../models/Registration');

router.get('/index',(req,res)=>{
    res.render('index')
})
router.post('/index',(req,res) =>{
    console.log(req.body)
})

router.post('/signup',(req,res)=>{
    console.log(req.body)
})
 
router.get('/sign',(req,res) =>{
res.render('signup')
})
router.get('/login',(req,res)=>{
    res.render('login')
})
router.get('/logout',(req,res)=>{
    res.render('logout')
})
router.post('/login', passport.authenticate('local',{failureRedirect:'/login'}),(req,res) =>{
  if (req.user.role ==='admin') {
    res.redirect('/admindashboard')
  }else if(req.user.role ==='salesattendant'){
    res.redirect('/salesdashboard')
  }else {
    res.redirect('/login')
  }
});



// router.post('/sign', async(req,res) =>{
//     try {
//       const{fullname,email,password} = req.body ;
//     //   if user already exists
//     let existingUser = await Registration.findOne({email:email.toLowerCase()})
//     if(existingUser){
//         return res.render('signup',{error:'Email is already registered'})
//     }
//      // const create new user
//      const newUser = new Registration({
//         fullname,
//         email: email.toLowerCase(),
//         password,
        
//      })
//      console.log(newUser)
//      await Registration.register(newUser,req.body.password,(err)=>{

//         if (err){

//             return res.redirect('/sign')

// }
//       res.redirect('/login')
//      })
//      res.redirect('/')
//     } catch (error) {
//         console.error(error)
//         res.render("")
        
//     }
// });

router.post('/sign', async (req, res) => {
  try {
    const { fullname, email, role, password } = req.body;

    if (!email || !password) {
      return res.render('signup', { error: 'All fields are required' });
    }

    // check if user exists
    const existingUser = await Registration.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.render('signup', {
        error: 'Email is already registered'
      });
    }

    // create user (DO NOT include password here)
    const newUser = new Registration({
      fullname,
      email: email.toLowerCase(),
      role,
    });

    // register user (handles password hashing)
    await Registration.register(newUser, password);

    // success
    res.redirect('/login');

  } catch (error) {
    console.error(error);

    res.render('signup', {
      error: 'Something went wrong. Try again.'
    });
  }
});

module.exports = router