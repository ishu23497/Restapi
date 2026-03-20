const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});


const PORT = process.env.PORT || 3000;
const productsRouter = require('./routes/products');


// middlewere use

app.use("/api/products", productsRouter);


const startServer = async() => {
  try {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error starting the server:', error);
  }
}

startServer();