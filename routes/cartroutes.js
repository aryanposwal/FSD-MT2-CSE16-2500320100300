
const express = require('express');
const router = express.Router();

const Cart = require('../models/cart');

// POST: Add product to cart
router.post('/', async (req, res) => {
    try {
        const cartItem = new Cart(req.body);
        await cartItem.save();

        res.status(201).json({
            message: 'Product added to cart',
            cartItem
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET: Retrieve cart items by username
router.get('/:userName', async (req, res) => {
    try {
        const items = await Cart.find({
            userName: req.params.userName
        }).populate('productId');

        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT: Update product quantity
router.put('/:id', async (req, res) => {
    try {
        const updatedItem = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity: req.body.quantity },
            { new: true, runValidators: true }
        );

        if (!updatedItem) {
            return res.status(404).json({
                message: 'Cart item not found'
            });
        }

        res.json({
            message: 'Cart quantity updated',
            updatedItem
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE: Remove item from cart
router.delete('/:id', async (req, res) => {
    try {
        const deletedItem = await Cart.findByIdAndDelete(
            req.params.id
        );

        if (!deletedItem) {
            return res.status(404).json({
                message: 'Cart item not found'
            });
        }

        res.json({
            message: 'Item removed from cart'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
