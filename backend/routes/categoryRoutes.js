const express = require("express");
const router = express.Router();
const { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory } = require("../controllers/CategoryController");
const { authenticate } = require("../middleware/auth");
const { authorizeRole } = require("../middleware/roleCheck");

router.get("/", authenticate, getAllCategories);
router.get("/:id", authenticate, getCategoryById);

// Hanya admin yang bisa mengubah data kategori
router.post("/", authenticate, authorizeRole("admin"), createCategory);
router.put("/:id", authenticate, authorizeRole("admin"), updateCategory);
router.delete("/:id", authenticate, authorizeRole("admin"), deleteCategory);

module.exports = router;
