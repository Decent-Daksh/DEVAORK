const express = require("express");
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const { validationResult } = require("express-validator");
const Order = require("../models/Orders");
const Product = require("../models/Product");
const { model } = require("mongoose");

// Router 1, Place Order using POST: "/api/order/placeorder"; (login required)
router.post("/placeorder", fetchuser, async (req, res) => {
  // If there are errors, return Bad request and the errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  const userId = req.user.id;
  const {
    totalAmount,
    paymentMethod,
    shippingAddress,
    billingAddress,
    productId,
    quantity,
    price,
  } = req.body;
  const notes = req.body.notes || "";
  try {
    const order = new Order({
      userId,
      totalAmount,
      paymentMethod,
      shippingAddress,
      billingAddress,
      items: [
        {
          productId,
          quantity,
          price,
        },
      ],
      notes,
    });
    const savedOrder = await order.save();

    // Fetch the product by its ID
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Check if enough stock is available
    if (product.stock < quantity) {
      return res.status(400).json({ error: "Insufficient stock available" });
    }

    // Deduct stock and save the product
    product.stock -= quantity;
    await product.save();

    res.status(201).json({ message: "order placed", orderId: savedOrder._id });
  } catch (error) {
    console.log("Error while ordering", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = model("router", router);