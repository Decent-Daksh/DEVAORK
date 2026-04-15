const express = require('express');
const mongoose = require('mongoose');

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/local", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Database connected successfully');
}).catch(err => {
  console.error('Database connection error:', err);
});

const products = new mongoose.Schema({
  name: String,
  category: String,
  brand : String,
  stock : Number,
  tags: String,
  discount_price: Number,
  original_price: Number,
  threshold: Number
})

const ProductsModel = mongoose.model("products", products);

app.get("/", (req, res)=>{
  ProductsModel.find({}).then((products)=>{
    res.json(products)
  }).catch((err)=>{
    console.log(err);
  })
})

app.listen(3000,()=>{
  console.log("server is running")
})