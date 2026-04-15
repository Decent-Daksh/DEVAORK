const { Schema, model } = require("mongoose");

const productschema = new Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
    index: 10
  },
  brand: {
    type: String,
    minlength: 2,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
  },
  original_price: {
    type: Number,
    required: true,
  },
  discount_price: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  threshold: {
    type: Number,
    required: true,
  },
  images: [
    {
      type: String,
      minlength: 3,
    },
  ],
  tags: [{
    type: String,
    require: true,
  }],
  createdAt:{
    type: Date,
    default: Date.now,
  },
  updatedAt:{
    type: Date,
    default: Date.now,
  }
});

module.exports = model("productschema", productschema);
