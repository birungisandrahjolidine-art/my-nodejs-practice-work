
const express = require('express')
const router = express.Router();

router.get('/add-salesform',(req,res)=>{
    res.render('addsalesform')
})

router.post('/add-salesform',(req,res)=>{
    console.log(req.body)
})

module.exports = router;