require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const paymentRoutes = require("./routes/paymentRoutes");
const orderRoutes = require("./routes/orderRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const Product = require("./models/Product");

const app = express();

// ENV CHECK
console.log("MONGO_URL =", process.env.MONGO_URL);

app.use(cors());
app.use(express.json());

// Static images
app.use("/images", express.static(path.join(__dirname, "images")));

// MongoDB Connection (FIXED + STABLE)
mongoose.set("strictQuery", true);

mongoose
  .connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 30000,
    connectTimeoutMS: 30000,
  })
  .then(async () => {
    console.log("MongoDB Connected Successfully");

    try {
      const count = await Product.countDocuments();
      console.log("Products Count =", count);
    } catch (err) {
      console.log("Products Count Error =", err.message);
    }
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
  });

// Routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/orders", orderRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API Running Successfully 🚀");
});

// PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server Running On Port ${PORT}`);
});