const express = require("express");
const router = express.Router();

const User = require("../models/UserModel");
const Product = require("../models/ProductModel");

// ADD USER (POST)
router.post("/add-user", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send("User Added Successfully");
  } catch (err) {
    res.status(500).send(err);
  }
});

// ADD PRODUCT (POST)
router.post("/add-product", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.send("Product Added Successfully");
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;
