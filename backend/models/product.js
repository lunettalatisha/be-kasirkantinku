'use strict';

// Import class Model dari Sequelize sebagai base class
const { Model } = require('sequelize');

/**
 * Model Product - merepresentasikan tabel 'Products' di database
 * Menyimpan data produk yang dijual di kasir
 */
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    /**
     * Mendefinisikan relasi (asosiasi) antar model
     * Method ini dipanggil otomatis oleh models/index.js
     */
    static associate(models) {
      // Setiap Product dimiliki oleh satu Category
      Product.belongsTo(models.Category, { foreignKey: 'categoryId' });

      // Satu Product bisa muncul di banyak TransactionDetail
      Product.hasMany(models.TransactionDetail, { foreignKey: 'productId' });
    }
  }

  // Inisialisasi kolom-kolom tabel Products
  Product.init({
    name: DataTypes.STRING,       // Nama produk
    price: DataTypes.INTEGER,     // Harga produk (dalam rupiah)
    stock: DataTypes.INTEGER,     // Jumlah stok yang tersedia
    image: DataTypes.STRING,      // Nama file gambar produk (disimpan di folder uploads)
    categoryId: DataTypes.INTEGER // Foreign key ke tabel Categories
  }, {
    sequelize,            // Instance koneksi Sequelize
    modelName: 'Product', // Nama model
  });

  return Product;
};
