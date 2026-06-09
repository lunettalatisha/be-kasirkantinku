'use strict';

// Import class Model dari Sequelize sebagai base class
const { Model } = require('sequelize');

/**
 * Model User - merepresentasikan tabel 'Users' di database
 * Menyimpan data akun pengguna (admin dan kasir)
 */
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Mendefinisikan relasi (asosiasi) antar model
     * Method ini dipanggil otomatis oleh models/index.js
     */
    static associate(models) {
      // Satu User bisa memiliki banyak Transaction (sebagai kasir)
      User.hasMany(models.Transaction, { foreignKey: 'userId' });
    }
  }

  // Inisialisasi kolom-kolom tabel Users
  User.init({
    nama: DataTypes.STRING,      // Nama lengkap user
    email: DataTypes.STRING,     // Email untuk login (harus unik)
    password: DataTypes.STRING,  // Password yang sudah di-hash (bcrypt)
    role: DataTypes.STRING       // Role user: "admin" atau "kasir"
  }, {
    sequelize,           // Instance koneksi Sequelize
    modelName: 'User',   // Nama model (digunakan sebagai key di db object)
  });

  return User;
};
