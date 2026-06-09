const express = require("express");
const router = express.Router();
const { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } = require("../controllers/ProductController");
const { authenticate } = require("../middleware/auth");
const { authorizeRole } = require("../middleware/roleCheck");
const upload = require("../middleware/upload");

router.get("/", authenticate, getAllProducts);
router.get("/:id", authenticate, getProductById);

// Hanya admin yang bisa mengubah data produk
router.post("/", authenticate, authorizeRole("admin"), upload.single("image"), createProduct);
router.put("/:id", authenticate, authorizeRole("admin"), upload.single("image"), updateProduct);
router.delete("/:id", authenticate, authorizeRole("admin"), deleteProduct);

module.exports = router;
