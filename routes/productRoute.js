const router = require("express").Router();
const productController = require("../controllers/ProductController");

router.post("/", productController.createProduct);

module.exports = router;