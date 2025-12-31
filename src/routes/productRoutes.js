const express = require("express");
const router = express.Router();
const productContoller = require("../controllers/productController");
const validateProduct = require("../middlewares/validateProduct");

router.post("/addProduct", validateProduct, productContoller.createProduct);

router.get("/getProducts", productContoller.getAllProducts);

router.put(
  "/updateProduct/:id",
  validateProduct,
  productContoller.updateProductById
);

router.delete("/deleteProduct/:id", productContoller.deleteProductById);

module.exports = router;
