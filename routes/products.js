const express = require("express");

const router = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsTesting,
} = require("../controllers/products");

router.route("/").get(getAllProducts).post(createProduct);
router.route("/testing").get(getAllProductsTesting);
router.route("/:id").get(getProductById).put(updateProduct).delete(deleteProduct);

module.exports = router;
