const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  password: String,
  gender: String,
});

module.exports = mongoose.model("User", userSchema);