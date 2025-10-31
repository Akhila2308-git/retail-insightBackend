const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  sold: { type: Number, required: true },
  reorderLevel: { type: Number, required: true },
});

module.exports = mongoose.model("Product", productSchema);


