const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const productRoutes = require("./routes/product");
const orderRoutes = require("./routes/order");
const authRoutes = require("./routes/auth");
const app = express();
const aiRoutes = require("./routes/ai");

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/orders", require("./routes/order"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/ai", aiRoutes);


// database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
