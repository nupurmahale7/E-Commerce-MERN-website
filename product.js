const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    console.error("PRODUCT API ERROR:", err);
    res.status(500).json({ error: "Server error fetching products" });
  }
});

module.exports = router;
