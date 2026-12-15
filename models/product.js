
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    productName: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: [Number.MIN_VALUE, "Price must be greater than zero"]
    },

    stock: {
        type: Number,
        required: true,
        min: [0, "Stock cannot be negative"]
    },

    description: {
        type: String
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
