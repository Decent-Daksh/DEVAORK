const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const validateProduct = require("../middleware/sanitizenewItems.js");
const fetchadmin = require("../middleware/fetchadmin");
const { body, validationResult } = require("express-validator");

//Routes 1: Get all Products using : GET "/api/product/fetchallproducts". No Login required
router.get("/fetchallproducts", async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query; // Default to page 1 and limit 10
    const pageInt = parseInt(page);
    const limitInt = parseInt(limit);

    const products = await Product.find()
      .skip((pageInt - 1) * limitInt) // Skip documents for previous pages
      .limit(limitInt); // Limit the number of documents returned

    // Optionally, include total count for front-end pagination control
    const totalProducts = await Product.countDocuments();

    res.status(200).json({
      products,
      totalPages: Math.ceil(totalProducts / limitInt),
      currentPage: pageInt,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

//Routes 2: GET searched Products using : GET "/api/product/searchproducts". Login required
router.get("/searchproducts", async (req, res) => {
  try {
    const { search, page = 1, limit = 32 } = req.query;
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);

    const productExist = await Product.find({ category: search }).lean();
    if (productExist.length === 0) {
      return res.status(404).json({massage:"Item not found"});
    }

    const products = await Product.find({ category: search })
      .skip((pageInt - 1) * limitInt)
      .limit(limitInt)
      .lean();

    const totalProducts = await Product.countDocuments({ category: search });

    res.status(200).json({
      products,
      totalPages: Math.ceil(totalProducts / limitInt),
      currentPage: pageInt,
    });
  } catch (error) {
    console.error("Error while searching product", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

//Routes 3: Add new Products using : POST "/api/product/addproduct". Login required
router.post(
  "/addproduct",
  [
    body("name", "Enter a valid name of item").isString().notEmpty().escape(),
    body("category", "Choose a category").isString().notEmpty().escape(),
    body("brand", "Enter a valid brand").isString().notEmpty().escape(),
    body("tags", "Enter valid tags").isString().notEmpty().escape(),
    body("description", "Enter a valid description")
      .isString()
      .notEmpty()
      .escape(),
    body("stock", "Stock must be a number").isInt({ min: 0 }),
    body("threshold", "Threshold must be a number").isInt({ min: 0 }),
    body("original_price", "Original price must be a number").isFloat({
      min: 0,
    }),
    body("discount_price", "Discount price must be a number").isFloat({
      min: 0,
    }),
  ],
  validateProduct,
  fetchadmin,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
      }

      let success = false;
      const productExists = await Product.findOne({ name: req.body.name });
      if (productExists) {
        return res
          .status(300)
          .json({ success, message: "Product already exist" });
      }
      const product = new Product();
      product.name = req.body.name;
      product.brand = req.body.brand;
      product.description = req.body.description;
      product.category = req.body.category;
      product.original_price = req.body.original_price;
      product.discount_price = req.body.discount_price;
      product.stock = req.body.stock;
      product.threshold = req.body.threshold;
      product.images = req.body.images || "no avilable";
      product.tags = req.body.tags;

      await product.save();
      success = true;
      return res
        .status(200)
        .json({ success, message: "Product added successfully" });
    } catch (error) {
      console.error("Error in adding product", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  }
);

//Routes 4: Update an existing Products using : PUT "/api/product/deleteproducts". Login required
router.put("/updateproducts", fetchadmin, async (req, res) => {
  try {
    let success = false;
    const productExist = await Product.findOne({ name: req.body.name });
    if (!productExist) {
      return res.status(404).send("Product not found");
    }

    const product = new Product();
    product.name = req.body.name || product.name;
    product.category = req.body.category || product.category;
    product.brand = req.body.brand || product.brand;
    product.description = req.body.description || product.description;
    product.original_price = req.body.original_price || product.original_price;
    product.discount_price = req.body.discount_price || product.discount_price;
    product.stock = req.body.stock || product.stock;
    product.threshold = req.body.threshold || product.threshold;
    product.images = req.body.images || product.images;
    product.tags = req.body.tags || product.tags;
    product.createdAt = product.createdAt;
    product.updatedAt = Date.now;

    await product.save();
    success = true;
    return res.status(202).json({success, message:"Product details updated"});

  } catch (err) {
    console.log("Error while deleting", err);
    return res.status(500).send("Internal server error");
  }
});

//Routes 5: Delete Products using : DELETE "/api/product/deleteproducts". Login required
router.delete("/addproduct", fetchadmin, async (req, res) => {
  try {
    let success = false;
    const productExist = await Product.findOne({ name: req.body.name });
    if (!productExist) {
      return res.status(404).send("Product not found for delete!");
    }
    const product = new Product();
    product.name = req.body.name;
    await product.remove();
    success = true;
    return res
      .status(204)
      .json({ success, message: "producted deleted successfully" });
  } catch (err) {
    console.log("Error while deleting", err);
    return res.status(500).send("Internal server error");
  }
});

module.exports = router;