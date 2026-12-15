
const express = require("express");
const router = express.Router();

const Order = require("../models/order");

// POST: Place a new order
router.post("/", async (req, res) => {
    try {
        const { userName, products } = req.body;

        if (!userName || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                message: "Username and products are required"
            });
        }

        const totalAmount = products.reduce((total, item) => {
            return total + (Number(item.price) * Number(item.quantity));
        }, 0);

        const order = new Order({
            userName,
            products,
            totalAmount
        });

        await order.save();

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET: Retrieve all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find();

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET: Retrieve order by ID
router.get("/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
