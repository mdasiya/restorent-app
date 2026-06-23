const express = require("express");
const router = express.Router();
const Order = require("../models/OrderModel");



router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);

    await order.save();

    res.json({
      success: true,
      data: order,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});



router.get("/", async (req, res) => {
  try {

    const orders = await Order.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: orders,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
});



router.get("/:id", async (req, res) => {

  try {

    const order = await Order.findById(req.params.id);

    res.json({
      success: true,
      data: order,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
});

module.exports = router;