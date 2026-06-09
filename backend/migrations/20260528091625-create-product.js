'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * Fungsi up: dijalankan saat migrate (membuat tabel baru)
   * Membuat tabel 'Products' di database
   */
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Products', {
      // Primary key, auto increment
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // Nama produk
      name: {
        type: Sequelize.STRING
      },
      // Harga produk dalam satuan rupiah
      price: {
        type: Sequelize.INTEGER
      },
      // Jumlah stok produk yang tersedia
      stock: {
        type: Sequelize.INTEGER
      },
      // Nama file gambar produk (disimpan di folder uploads)
      image: {
        type: Sequelize.STRING
      },
      // Foreign key yang merujuk ke tabel Categories
      categoryId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Categories', // Nama tabel yang dirujuk
          key: 'id'            // Kolom yang dirujuk
        },
        onUpdate: 'CASCADE',   // Jika id kategori diupdate, update juga di sini
        onDelete: 'SET NULL'   // Jika kategori dihapus, set categoryId menjadi NULL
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
   * Menghapus tabel 'Products' dari database
   */
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Products');
  }
};
