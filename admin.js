const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/isAdmin");

const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");

/* 🔹 Get all orders */
router.get("/orders", authMiddleware, isAdmin, async (req, res) => {
  const orders = await Order.find().populate("user", "name email");
  res.json(orders);
});

/* 🔹 Get all users */
router.get("/users", authMiddleware, isAdmin, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

/* 🔹 Get all products */
router.get("/products", authMiddleware, isAdmin, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

module.exports = router;
