const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    isActive: Boolean,
});

module.exports = mongoose.model("User", userSchema); // lowercase same as definition
