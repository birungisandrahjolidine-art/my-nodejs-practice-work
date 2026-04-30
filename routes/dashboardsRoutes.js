const express = require('express');
const router = express.Router();
const passport = require('passport')

router.get('/admindashboard', (req, res) => {
  res.render('admindashboard');
});

router.get('/salesdashboard', (req, res) => {
  res.render('salesdashboard');
});

router.get('/stockdashboard', (req, res) => {
  res.render('stockdashboard');
});

module.exports = router;