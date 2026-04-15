const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const fetchuser = require("../middleware/fetchuser");
const { validationResult } = require("express-validator");

// Route 1: Add to Cart : POST:api/cart/addtocart (Login required)
router.post('/addtocart', fetchuser, async (req, res) => {

    // Validate request body
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }

    const { productId, quantity } = req.body;

    try {
        // Check if the user already has a cart
        let cart = await Cart.findOne({ userId: req.user.id });

        // If no cart exists, create a new cart for the user
        if (!cart) {
            cart = new Cart({ userId: req.user.id, items: [] });
        }

        // Check if the product already exists in the cart
        const existingItemIndex = cart.items.findIndex(item => item.productId.toString() === productId);

        if (existingItemIndex !== -1) {
            // Update quantity if product already exists in the cart
            cart.items[existingItemIndex].quantity += quantity;
        } else {
            // Add new product to the cart
            cart.items.push({ productId, quantity });
        }

        // Save the updated cart
        await cart.save();

        res.status(201).json({ message: "Item added to cart successfully!" });
    } catch (error) {
        console.error("Error adding to cart:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// Route 2: Get items form cart: GET:api/getcartitems. (login required)
router.get('/getcartitems', fetchuser, async(req, res)=>{
    try {
        const userId = req.user.id;
        const cart = await Cart.findOne({userId }).select("items.productId items.quantity");

        if (!cart || cart.items.length === 0) {
            return res.status(404).json({ message: "Your cart is empty!" });
        }

        const productIds = cart.items.map(item => item.productId);
        const quantity = cart.items.map(item => item.quantity);

        const products = await Product.find({ _id: { $in: productIds } }).select("name price images stock discount_price original_price brand threshold");
        res.status(200).json({ products, quantity });
    } catch (error) {
        console.error("Error adding to cart:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// Route 3: Remove items form cart: DELETE:api/removecartitems. (login required)
router.delete('/removecartitems', fetchuser, async(req, res)=>{
    try {
        const userId = req.user.id;
        const cart = await Cart.findOne({userId });
        const {productId} = req.body;
        const existingItemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
        if (existingItemIndex !== -1) {
            cart.items.splice(existingItemIndex, 1);
        } else {
            return res.status(404).json({ message: "Item not found in cart" });
        }
        
        await cart.save();
        res.status(200).json({ message: "Item removed from cart successfully!" });
        
    } catch (error) {
        console.error("Error adding to cart:", error);
        res.status(500).json({ error: "Internal Server Error" });
        
    }
});

module.exports = router;