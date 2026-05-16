const fs = require('fs').promises;
const path = require('path');

const DB_PATH = path.join(__dirname, '../../data/products.json');

// Ensure data directory exists
const initializeDB = async () => {
    try {
        const dataDir = path.dirname(DB_PATH);
        await fs.mkdir(dataDir, { recursive: true });
        try {
            await fs.access(DB_PATH);
        } catch {
            await fs.writeFile(DB_PATH, JSON.stringify([], null, 2));
        }
    } catch (error) {
        console.error('Error initializing database:', error);
    }
};

const getProducts = async () => {
    try {
        const data = await fs.readFile(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading products:', error);
        return [];
    }
};

const addProduct = async (product) => {
    try {
        const products = await getProducts();
        products.push({
            ...product,
            id: Date.now(), // Simple unique ID
            createdAt: new Date().toISOString()
        });
        await fs.writeFile(DB_PATH, JSON.stringify(products, null, 2));
        return product;
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

module.exports = {
    initializeDB,
    getProducts,
    addProduct
};
