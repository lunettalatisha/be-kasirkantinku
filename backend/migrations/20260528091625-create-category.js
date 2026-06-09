'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * Fungsi up: dijalankan saat migrate (membuat tabel baru)
   * Membuat tabel 'Categories' di database
   */
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Categories', {
      // Primary key, auto increment
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // Nama kategori produk (contoh: Makanan, Minuman)
      name: {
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
   * Menghapus tabel 'Categories' dari database
   */
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Categories');
  }
};
