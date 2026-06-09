'use strict';

// Import class Model dari Sequelize sebagai base class
const { Model } = require('sequelize');

/**
 * Model TransactionDetail - merepresentasikan tabel 'TransactionDetails' di database
 * Menyimpan detail setiap item yang dibeli dalam satu transaksi
 * Berfungsi sebagai tabel penghubung antara Transaction dan Product
 */
module.exports = (sequelize, DataTypes) => {
  class TransactionDetail extends Model {
    /**
     * Mendefinisikan relasi (asosiasi) antar model
     * Method ini dipanggil otomatis oleh models/index.js
     */
    static associate(models) {
      // Setiap TransactionDetail adalah bagian dari satu Transaction
      TransactionDetail.belongsTo(models.Transaction, { foreignKey: 'transactionId' });

      // Setiap TransactionDetail merujuk ke satu Product yang dibeli
      TransactionDetail.belongsTo(models.Product, { foreignKey: 'productId' });
    }
  }

  // Inisialisasi kolom-kolom tabel TransactionDetails
  TransactionDetail.init({
    transactionId: DataTypes.INTEGER, // Foreign key ke tabel Transactions
    productId: DataTypes.INTEGER,     // Foreign key ke tabel Products
    quantity: DataTypes.INTEGER,      // Jumlah produk yang dibeli
    price: DataTypes.INTEGER          // Harga satuan produk saat transaksi terjadi
  }, {
    sequelize,                    // Instance koneksi Sequelize
    modelName: 'TransactionDetail', // Nama model
  });

  return TransactionDetail;
};
