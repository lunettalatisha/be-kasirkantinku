'use strict';

// Import modul bawaan Node.js untuk membaca isi direktori
const fs = require('fs');

// Import modul path untuk memanipulasi path file
const path = require('path');

// Import Sequelize ORM
const Sequelize = require('sequelize');

// Import process untuk mengakses environment variable
const process = require('process');

// Ambil nama file ini sendiri (index.js) agar tidak ikut di-load sebagai model
const basename = path.basename(__filename);

// Tentukan environment yang aktif: development, test, atau production
const env = process.env.NODE_ENV || 'development';

// Ambil konfigurasi database sesuai environment dari config.json
const config = require(__dirname + '/../config/config.json')[env];

// Objek untuk menyimpan semua model yang sudah di-load
const db = {};

// Inisialisasi koneksi Sequelize
let sequelize;
if (config.use_env_variable) {
  // Jika konfigurasi menggunakan environment variable (untuk production)
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  // Jika konfigurasi menggunakan nilai langsung dari config.json (untuk development)
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

// Baca semua file .js di folder models (kecuali index.js dan file test)
// lalu daftarkan setiap model ke dalam objek db
fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&       // Abaikan file hidden (dimulai dengan titik)
      file !== basename &&              // Abaikan file ini sendiri (index.js)
      file.slice(-3) === '.js' &&       // Hanya ambil file .js
      file.indexOf('.test.js') === -1   // Abaikan file test
    );
  })
  .forEach(file => {
    // Import setiap model dan daftarkan ke objek db dengan nama modelnya
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

// Jalankan method associate() di setiap model jika ada
// untuk mendaftarkan relasi antar model (hasMany, belongsTo, dll)
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Tambahkan instance sequelize dan class Sequelize ke objek db
// agar bisa diakses dari file lain
db.sequelize = sequelize;
db.Sequelize = Sequelize;

// Export objek db yang berisi semua model dan koneksi database
module.exports = db;
