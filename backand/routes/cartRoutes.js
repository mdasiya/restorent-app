const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");



router.get("/", async (req, res) => {
  try {
    const data = await Cart.find();

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});



router.post("/", async (req, res) => {
  try {
    const cartItem = new Cart(req.body);

    await cartItem.save();

    res.json({
      success: true,
      data: cartItem,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});



router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Item Removed",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;