const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');

router.get('/add-stockform', (req, res) => {
    res.render('addstockform');
});

router.post('/add-stockform', async (req, res) => {
    try {
        const { itemName, quantity, unitPrice, sellingPrice, supplierName, date, paymentMethod
        } = req.body;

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

        res.redirect('/');

    } catch (error) {
        console.error("Error saving stock:", error);
        res.status(500).send('Error saving stock');
    }
});

// router.post('/stock',(req,res)=>{
//     console.log(req.body)
// })

module.exports = router;