
const express = require('express')
const router = express.Router();

router.get('/add-stockform',(req,res)=>{
    res.render('addstockform')
})

router.post('/add-stockform',(req,res)=>{
    console.log(req.body)
})

module.exports = router;