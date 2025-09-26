const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);

const productSchema = new mongoose.Schema({
  id:{
    type: Number,
    required:true,
    uniqure:true
  },
  url: String,
  detailUrl: String,
  title: Object,
  price: Object,
  quantity: Number,
  description: String,
  discount: String,
  tagline: String
});

// yahan seedha plugin use karna hai
productSchema.plugin(AutoIncrement, { inc_field: "id" });

const products = mongoose.model("product", productSchema);

module.exports = products;
