const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');
const { isAttendant, isAdmin, isManager } = require('../middleware/auth');

router.get('/add-stockform', (req, res) => {
    res.render('addstockform');
});

router.post('/add-stockform', async (req, res) => {
    try {
        const { itemName, quantity, unitPrice, sellingPrice, supplierName, date, paymentMethod } = req.body;

        const newStock = new Stock({
            itemName,
            quantity,
            unitPrice,
            sellingPrice,
            supplierName,
            date,
            paymentMethod
        });

        console.log("NEW STOCK:", newStock);
        await newStock.save();

        res.redirect('/stockdashboard'); // Redirect to a dashboard instead of home if preferred

    } catch (error) {
        console.error("Error saving stock:", error);
        res.status(500).send('Error saving stock');
    }
});

// Note: This route is currently empty. You'll need to add a handler eventually!
router.get('/stock/edit/:id', async (req, res) => {
    try {
        
    } catch (error) {
        
    }
});

module.exports = router;