
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const cartRoutes = require("./routes/cartroutes");
const orderRoutes = require("./routes/orderroutes");
const productRoutes = require("./routes/productroutes");

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("E-Commerce Management API is Running");
});

// Module 1: Product routes
app.use("/api/products", productRoutes);

// Module 2: Cart routes
app.use("/api/cart", cartRoutes);

// Module 3: Order routes
app.use("/api/orders", orderRoutes);

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
