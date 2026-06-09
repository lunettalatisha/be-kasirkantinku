const express = require("express");
const router = express.Router();
const { createTransaction, getAllTransactions, getTransactionById } = require("../controllers/TransactionController");
const { authenticate } = require("../middleware/auth");
const { authorizeRole } = require("../middleware/roleCheck");

router.use(authenticate); // Semua route transaksi wajib login

router.get("/", getAllTransactions);
router.get("/:id", getTransactionById);

// Hanya kasir yang bisa membuat transaksi baru
router.post("/", authorizeRole("kasir"), createTransaction);

module.exports = router;
