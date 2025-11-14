const mongoose = require("mongoose");

const uploadSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  url: String,
  originalName: String
}, { timestamps: true });

module.exports = mongoose.model("Upload", uploadSchema, "uploads");
