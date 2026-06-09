'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * Fungsi up: dijalankan saat migrate (membuat tabel baru)
   * Membuat tabel 'Transactions' di database
   */
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Transactions', {
      // Primary key, auto increment
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // Foreign key yang merujuk ke tabel Users (kasir yang melakukan transaksi)
      userId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Users', // Nama tabel yang dirujuk
          key: 'id'       // Kolom yang dirujuk
        },
        onUpdate: 'CASCADE', // Jika id user diupdate, update juga di sini
        onDelete: 'SET NULL' // Jika user dihapus, set userId menjadi NULL
      },
      // Total harga semua item yang dibeli
      totalPrice: {
        type: Sequelize.INTEGER
      },
      // Jumlah uang yang dibayarkan pelanggan
      paymentAmount: {
        type: Sequelize.INTEGER
      },
      // Kembalian uang kepada pelanggan
      changeAmount: {
        type: Sequelize.INTEGER
      },
      // Tanggal dan waktu transaksi dilakukan
      date: {
        type: Sequelize.DATE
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
   * Menghapus tabel 'Transactions' dari database
   */
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Transactions');
  }
};
