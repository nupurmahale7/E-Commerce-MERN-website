const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// Recommend products based on category of last viewed product
router.get("/:id", async (req, res) => {
  try {
    const lastProduct = await Product.findById(req.params.id);
    if (!lastProduct) return res.status(404).json({ message: "Product not found" });

    const recommended = await Product.find({
      category: lastProduct.category,
      _id: { $ne: lastProduct._id },
    });

    res.status(200).json(recommended);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
