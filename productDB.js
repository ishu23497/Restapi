require('dotenv').config();

const connectDB = require('./db/connect');
const product = require('./model/product');
const productJsonData = require('./products.json');

const start = async() => {
    try {
        await connectDB(process.env.MONGO_URI);
        await product.create(productJsonData);
        console.log('Products created successfully');
    } catch (error) {
        console.error('Error creating products:', error);
    }
};

start();

