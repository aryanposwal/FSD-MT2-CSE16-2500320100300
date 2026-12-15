
const express = require("express");
const router = express.Router();
const Product = require("../models/product");

// 1. ADD PRODUCT - POST
router.post("/", async (req, res) => {
    try {
        const { productName, category, price, stock, description } = req.body;

        if (!productName || !category) {
            return res.status(400).json({
                message: "Product name and category are required"
            });
        }

        if (price === undefined || price === null || price <= 0) {
            return res.status(400).json({
                message: "Price must be greater than zero"
            });
        }

        if (stock === undefined || stock === null || stock < 0) {
            return res.status(400).json({
                message: "Stock cannot be negative"
            });
        }

        const product = new Product({
            productName,
            category,
            price,
            stock,
            description
        });

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. GET PRODUCT BY ID
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
});

// 4. UPDATE PRODUCT - PUT
router.put("/:id", async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 5. DELETE PRODUCT
router.delete("/:id", async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
});

module.exports = router;
