let products = [
  { id: 1, name: "Product A", price: 29.99, description: "Description for Product A" },
  { id: 2, name: "Product B", price: 49.99, description: "Description for Product B" },
  { id: 3, name: "Product C", price: 9.99, description: "Description for Product C" },
];

let nextId = 4;

const getAllProducts = (req, res) => {
  res.status(200).json({ success: true, count: products.length, data: products });
};

const getProductById = (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  res.status(200).json({ success: true, data: product });
};

const createProduct = (req, res) => {
  const { name, price, description } = req.body;
  if (!name || price === undefined || typeof price !== "number" || price < 0) {
    return res.status(400).json({ success: false, message: "Name and a non-negative numeric price are required" });
  }
  const newProduct = { id: nextId++, name, price, description: description || "" };
  products.push(newProduct);
  res.status(201).json({ success: true, data: newProduct });
};

const updateProduct = (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  const { name, price, description } = req.body;
  const updates = {};
  if (name) updates.name = name;
  if (price !== undefined) updates.price = price;
  if (description !== undefined) updates.description = description;
  products[index] = { ...products[index], ...updates };
  res.status(200).json({ success: true, data: products[index] });
};

const deleteProduct = (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ success: true, data: deleted });
};

const getAllProductsTesting = (req, res) => {
  res.status(200).json({ success: true, data: "All products (testing)" });
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, getAllProductsTesting };