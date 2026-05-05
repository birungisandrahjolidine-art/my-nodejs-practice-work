const express = require("express");
const router = express.Router();
const Sale = require("../models/Sale");
const Stock = require("../models/Stock");
const {isAttendant, isAdmin}= require('../middleware/auth');

  router.get("/add-salesform", async(req, res) => {
  try {
    const items = await Stock.find({ quantity: { $gt: 0 } }); //returning items from DB
    res.render("addsalesform", { items }); //specifing items we need from DB that are greater than 0
  } catch (error) {
    res.status(500).send("server error");
    console.error("error", error.message);
  }
});


router.post("/add-salesform", async (req, res) => {
  try {
    const {date, itemId, CustomerName, PhoneNumber, Category, quantity, unit_price, PaymentMethod} = req.body;
   const item = await Stock.findById(itemId)
      if(!item) return res.status(404).send('Item not found')
      if(item.quantity < quantity){
        return res.status(400).send('not enough stock available')
      }  
      //Deduct quantity sold from stock quantity and sav ethe new quantity to the stock collection
      item.quantity -= quantity
      await item.save()

//Record the sale
    const newSale = new Sale({
      date,
      CustomerName,
      PhoneNumber,
      itemName:itemId,
      Category,
      quantity,
      unit_price,
      PaymentMethod,
      // attendant:req.user._id
    });

    console.log(newSale);

    await newSale.save().then(result => console.log(result)).catch(error =>console.log(error));

    res.redirect("/salesdashboard");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving Salestock");
  }
});
//Get sales from the Db
router.get("/salesdashboard", async (req, res) => {
  try {
    const dbSales = await Sale.find()
    .populate('itemName','itemName' )
    .populate('attendant','fullname')
    .sort({date:-1})
    res.render("salesdashboard",{dbSales});
  } catch (error) {
    console.error(error.message)
    res.status(400).send('Unable to pick sales from the db')
  }
  
});
//  Update sale
router.get('/sale/edit/:id',async(req,res) =>{
  try {
    const sale = await Sale.findById(req.params.id)
    if(!sale)return res.status(404).send('Sale not found')
      res.render('sale_edit',{sale})
  } catch (error) {
   console.log(error) 
  }
})
router.post('/sale/edit/:id',async(req,res) =>{
  try {
    const {CustomerName,PhoneNumber,quantity,unit_price}=req.body;
    await Sale.findByIdAndUpdate(req.params.id,{
      CustomerName,
      PhoneNumber,
      quantity,
      unit_price
    })
    res.redirect('/salesdashboard');
  } catch (error) {
    console.error(error.message)
    const sale = await Sale.findById(req.params.id)
      res.render('sale_edit', { sale });
  }
} )
module.exports = router;
