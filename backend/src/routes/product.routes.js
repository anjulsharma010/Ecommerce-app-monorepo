const express = require("express");
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");
const { adminOnly } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/",adminOnly, createProduct);
router.put("/:id",adminOnly, updateProduct);
router.delete("/:id",adminOnly, deleteProduct);

module.exports = router;