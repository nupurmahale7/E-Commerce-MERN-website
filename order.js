const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

// ✅ CREATE ORDER
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, totalAmount, paymentMethod, address, phone } = req.body;

    console.log("👉 USER:", req.user);
    console.log("👉 BODY:", req.body);

    if (!req.user?.id || !items || !totalAmount || !paymentMethod) {
      console.log("❌ Missing fields");
      return res.status(400).json({ message: "Missing fields" });
    }

    const order = new Order({
      user: req.user.id,
      items,
      totalAmount,
      paymentMethod,
      address,
      phone,
    });

    await order.save();

    res.status(201).json(order);
  } catch (error) {
    console.error("❌ Order Error:", error);
    res.status(500).json({ message: "Order failed" });
  }
});

// ✅ GET MY ORDERS
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (error) {
    console.error("❌ Fetch Orders Error:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

module.exports = router;
