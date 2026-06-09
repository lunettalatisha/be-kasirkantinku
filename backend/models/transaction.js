'use strict';

// Import class Model dari Sequelize sebagai base class
const { Model } = require('sequelize');

/**
 * Model Transaction - merepresentasikan tabel 'Transactions' di database
 * Menyimpan data kepala transaksi (header) setiap penjualan
 */
module.exports = (sequelize, DataTypes) => {
  class Transaction extends Model {
    /**
     * Mendefinisikan relasi (asosiasi) antar model
     * Method ini dipanggil otomatis oleh models/index.js
     */
    static associate(models) {
      // Setiap Transaction dilakukan oleh satu User (kasir)
      Transaction.belongsTo(models.User, { foreignKey: 'userId' });

      // Satu Transaction memiliki banyak TransactionDetail (item yang dibeli)
      Transaction.hasMany(models.TransactionDetail, { foreignKey: 'transactionId' });
    }
  }

  // Inisialisasi kolom-kolom tabel Transactions
  Transaction.init({
    userId: DataTypes.INTEGER,        // Foreign key ke tabel Users (kasir yang bertugas)
    totalPrice: DataTypes.INTEGER,    // Total harga seluruh item yang dibeli
    paymentAmount: DataTypes.INTEGER, // Jumlah uang yang dibayarkan pelanggan
    changeAmount: DataTypes.INTEGER,  // Kembalian (paymentAmount - totalPrice)
    date: DataTypes.DATE              // Tanggal dan waktu transaksi
  }, {
    sequelize,                // Instance koneksi Sequelize
    modelName: 'Transaction', // Nama model
  });

  return Transaction;
};
