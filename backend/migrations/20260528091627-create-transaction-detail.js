'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * Fungsi up: dijalankan saat migrate (membuat tabel baru)
   * Membuat tabel 'TransactionDetails' di database
   * Tabel ini menyimpan detail setiap item yang dibeli dalam satu transaksi
   */
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('TransactionDetails', {
      // Primary key, auto increment
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // Foreign key yang merujuk ke tabel Transactions (transaksi induk)
      transactionId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Transactions', // Nama tabel yang dirujuk
          key: 'id'              // Kolom yang dirujuk
        },
        onUpdate: 'CASCADE', // Jika id transaksi diupdate, update juga di sini
        onDelete: 'CASCADE'  // Jika transaksi dihapus, hapus juga detail-nya
      },
      // Foreign key yang merujuk ke tabel Products (produk yang dibeli)
      productId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Products', // Nama tabel yang dirujuk
          key: 'id'          // Kolom yang dirujuk
        },
        onUpdate: 'CASCADE', // Jika id produk diupdate, update juga di sini
        onDelete: 'SET NULL' // Jika produk dihapus, set productId menjadi NULL
      },
      // Jumlah produk yang dibeli dalam transaksi ini
      quantity: {
        type: Sequelize.INTEGER
      },
      // Harga satuan produk pada saat transaksi terjadi
      // (disimpan terpisah karena harga bisa berubah di masa depan)
      price: {
        type: Sequelize.INTEGER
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
   * Menghapus tabel 'TransactionDetails' dari database
   */
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('TransactionDetails');
  }
};
