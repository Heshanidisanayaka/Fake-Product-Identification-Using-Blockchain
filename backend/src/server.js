const express = require('express');
const cors = require('cors');
require('dotenv').config();

const dbService = require('./services/dbService');

const app = express();
const PORT = process.env.PORT || 5001;

// Initialize Database
dbService.initializeDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/products', async (req, res) => {
    const products = await dbService.getProducts();
    res.json(products);
});

app.post('/api/products', async (req, res) => {
    try {
        const product = await dbService.addProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save product' });
    }
});

// Basic Route
app.get('/', (req, res) => {
    res.json({ message: "Welcome to Fake Product Identification API" });
});

// Health check route
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start Server
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

server.on('error', (err) => {
    console.error('Server Error:', err);
});
