const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query;

    let filter = {};

    
    if (category) {
      filter.category = category;
    }

    
    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    const data = await Product.find(filter);

    
    console.log(data);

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


router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    res.json({
      success: true,
      data: product,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ADD PRODUCT
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);

    await product.save();

    res.json({
      success: true,
      data: product,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;