const mongoose = require("mongoose");

const ProductSchema =  new mongoose.Schema({
    name: String,
    price: Number,
    color: String,
    size: String,
    qty: Number,
});

module.exports = mongoose.model("Product", ProductSchema);
