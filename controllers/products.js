const Product = require("../model/Product");

const getAllProducts = async (req, res) => {
  const myData = await Product.find({})
  res.status(200).json({ myData });
};

const getAllProductsTesting = async (req, res) => {
  const myData = await Product.find({})
  res.status(200).json({ success: true, data: myData });
};
  
module.exports = { getAllProducts, getAllProductsTesting };