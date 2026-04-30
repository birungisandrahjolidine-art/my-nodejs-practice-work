const express = require("express");
const router = express.Router();
const Sales = require("../models/Sale");
const Stock = require("../models/Stock");
router.get("/add-salesform", async (req, res) => {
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
    const newSales = new Sales({
      date,
      CustomerName,
      PhoneNumber,
      itemName:itemId,
      Category,
      quantity,
      unit_price,
      PaymentMethod,
    //   attendant:req.user._id
    });

    console.log(newSales);

    await newSales.save();

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving Salestock");
  }
});

module.exports = router;
