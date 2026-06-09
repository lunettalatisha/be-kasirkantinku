const { Transaction, TransactionDetail, Product, User, sequelize } = require("../models");

const createTransaction = async (req, res) => {
  const cart = req.body.items || req.body.cart;
  const { paymentAmount } = req.body;

  if (!cart || cart.length === 0) {
    return res.status(400).json({ message: "Keranjang belanja kosong" });
  }

  // Gunakan database transaction agar semua operasi berhasil atau gagal bersama
  const dbTransaction = await sequelize.transaction();
  try {
    let totalPrice = 0;
    const detailsData = [];

    for (const item of cart) {
      const product = await Product.findByPk(item.productId, { transaction: dbTransaction });
      if (!product) {
        await dbTransaction.rollback();
        return res.status(404).json({ message: `Produk ID ${item.productId} tidak ditemukan` });
      }

      const qty = item.quantity || item.qty || 1;

      if (product.stock < qty) {
        await dbTransaction.rollback();
        return res.status(400).json({ message: `Stok ${product.name} tidak mencukupi` });
      }

      const itemPrice = item.price || product.price;
      totalPrice += itemPrice * qty;
      detailsData.push({ productId: product.id, quantity: qty, price: itemPrice, product });
    }

    const pay = paymentAmount || req.body.totalPrice;
    if (pay < totalPrice) {
      await dbTransaction.rollback();
      return res.status(400).json({ message: "Jumlah bayar kurang dari total belanja" });
    }

    const changeAmount = pay - totalPrice;

    const transaction = await Transaction.create({
      userId: req.user.id, // ID kasir yang sedang login
      totalPrice,
      paymentAmount: pay,
      changeAmount,
      date: new Date()
    }, { transaction: dbTransaction });

    for (const detail of detailsData) {
      await TransactionDetail.create({
        transactionId: transaction.id,
        productId: detail.productId,
        quantity: detail.quantity,
        price: detail.price
      }, { transaction: dbTransaction });

      // Kurangi stok produk sesuai jumlah yang dibeli
      await Product.update(
        { stock: detail.product.stock - detail.quantity },
        { where: { id: detail.productId }, transaction: dbTransaction }
      );
    }

    await dbTransaction.commit();

    res.status(201).json({
      message: "Transaksi berhasil",
      transaction: {
        id: transaction.id,
        totalPrice: transaction.totalPrice,
        paymentAmount: transaction.paymentAmount,
        changeAmount: transaction.changeAmount,
        date: transaction.date
      }
    });
  } catch (error) {
    await dbTransaction.rollback();
    res.status(500).json({ message: "Gagal membuat transaksi", error: error.message });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      include: [
        { model: User, attributes: ["id", "nama"] },
        {
          model: TransactionDetail,
          include: [{ model: Product, attributes: ["id", "name"] }]
        }
      ],
      order: [["date", "DESC"]]
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: error.message });
  }
};

const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ["id", "nama"] },
        {
          model: TransactionDetail,
          include: [{ model: Product, attributes: ["id", "name"] }]
        }
      ]
    });
    if (!transaction) return res.status(404).json({ message: "Transaksi tidak ditemukan" });
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: error.message });
  }
};

module.exports = { createTransaction, getAllTransactions, getTransactionById };
