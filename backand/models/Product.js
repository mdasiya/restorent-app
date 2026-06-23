const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  subtitle: {
    type: String,
    default: "",
  },

  description: {
    type: String,
    default: "",
  },

  price: {
    type: Number,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  weight: {
    type: String,
    default: "300g",
  },

  deliveryTime: {
    type: String,
    default: "10 MINS",
  },

  rating: {
    type: Number,
    default: 4.5,
  },

  offer: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Product", productSchema);