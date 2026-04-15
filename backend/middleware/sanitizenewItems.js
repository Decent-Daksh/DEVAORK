const { validationResult } = require('express-validator');

const validateProduct = (req, res, next) => {
    const errors = validationResult(req);
    const product = req.body;

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    if (product.discount_price > product.original_price) {
        return res.status(400).json({ error: "Discount price cannot be greater than original price" });
    }
    if (product.stock < 0) {
        return res.status(400).json({ error: "Stock cannot be negative" });
    }
    if (product.threshold < 0) {
        return res.status(400).json({ error: "Threshold cannot be negative" });
    }
    if (product.discount_price < 0) {
        return res.status(400).json({ error: "Discount price cannot be negative" });
    }
    if (product.original_price < 0) {
        return res.status(400).json({ error: "Original price cannot be negative" });
    }
    if (product.threshold > product.stock) {
        return res.status(400).json({ error: "Threshold cannot be greater than stock" });
    }
    if (product.stock === 0) {
        return res.status(400).json({ error: "Stock cannot be zero" });
    }
    if (product.original_price === 0) {
        return res.status(400).json({ error: "Original price cannot be zero" });
    }
    if (product.discount_price === 0) {
        return res.status(400).json({ error: "Discount price cannot be zero" });
    }
    if (product.name === "") {
        return res.status(400).json({ error: "Name cannot be empty" });
    }
    if (product.category === "") {
        return res.status(400).json({ error: "Category cannot be empty" });
    }
    if (product.brand === "") {
        return res.status(400).json({ error: "Brand cannot be empty" });
    }
    if (product.tags === "") {
        return res.status(400).json({ error: "Tags cannot be empty" });
    }
    next();
};

module.exports =  validateProduct;