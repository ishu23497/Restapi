require('dotenv').config();
const express = require('express');
const connectDB = require('./db/connect');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

const PORT = process.env.PORT || 3000;
const productsRouter = require('./routes/products');

app.use("/api/products", productsRouter);

const startServer = async() => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error starting the server:', error);
  }
}

startServer();