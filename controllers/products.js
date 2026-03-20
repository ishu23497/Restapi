const getAllProducts = (req, res) => {
  res.status(200).json({ success: true, data: "All products" });
};

const getAllProductsTesting = (req, res) => {
  res.status(200).json({ success: true, data: "All products (testing)" });
};


module.exports = { getAllProducts, getAllProductsTesting };