const express = require("express");
const router = express.Router();
const { getAllUsers, getUserById, createUser, updateUser, deleteUser } = require("../controllers/UserController");
const { authenticate } = require("../middleware/auth");
const { authorizeRole } = require("../middleware/roleCheck");

// Semua route user hanya bisa diakses oleh admin
router.use(authenticate, authorizeRole("admin"));

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
