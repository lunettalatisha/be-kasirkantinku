'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * Fungsi up: dijalankan saat migrate (membuat tabel baru)
   * Membuat tabel 'Users' di database
   */
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      // Primary key, auto increment
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // Nama lengkap user
      nama: {
        type: Sequelize.STRING
      },
      // Email user, digunakan untuk login
      email: {
        type: Sequelize.STRING
      },
      // Password yang sudah di-hash menggunakan bcrypt
      password: {
        type: Sequelize.STRING
      },
      // Role user: "admin" atau "kasir"
      role: {
        type: Sequelize.STRING
      },
      // Timestamp dibuat otomatis oleh Sequelize
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      // Timestamp diupdate otomatis oleh Sequelize
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  /**
   * Fungsi down: dijalankan saat migrate:undo (menghapus tabel)
   * Menghapus tabel 'Users' dari database
   */
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};
