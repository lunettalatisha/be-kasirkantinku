'use strict';

// Import class Model dari Sequelize sebagai base class
const { Model } = require('sequelize');

/**
 * Model Category - merepresentasikan tabel 'Categories' di database
 * Menyimpan kategori produk (contoh: Makanan, Minuman, dll)
 */
module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    /**
     * Mendefinisikan relasi (asosiasi) antar model
     * Method ini dipanggil otomatis oleh models/index.js
     */
    static associate(models) {
      // Satu Category bisa memiliki banyak Product
      Category.hasMany(models.Product, { foreignKey: 'categoryId' });
    }
  }

  // Inisialisasi kolom-kolom tabel Categories
  Category.init({
    name: DataTypes.STRING  // Nama kategori produk
  }, {
    sequelize,               // Instance koneksi Sequelize
    modelName: 'Category',   // Nama model
  });

  return Category;
};
