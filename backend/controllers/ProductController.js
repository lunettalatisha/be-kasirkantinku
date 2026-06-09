const { Product, Category } = require("../models");
const fs = require("fs");
const path = require("path");

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({ include: [Category] });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: [Category] });
    if (!product) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, price, stock, categoryId } = req.body;
    const image = req.file ? req.file.filename : null;

    const product = await Product.create({ name, price, stock, image, categoryId });
    res.status(201).json({ message: "Produk berhasil ditambahkan", product });
  } catch (error) {
    res.status(500).json({ message: "Gagal membuat produk", error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { name, price, stock, categoryId } = req.body;
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    product.name = name || product.name;
    product.price = price || product.price;
    product.stock = stock || product.stock;
    product.categoryId = categoryId || product.categoryId;

    if (req.file) {
      // Hapus gambar lama dari server sebelum diganti
      if (product.image) {
        const oldImagePath = path.join(__dirname, "../uploads", product.image);
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      }
      product.image = req.file.filename;
    }

    await product.save();
    res.json({ message: "Produk berhasil diupdate", product });
  } catch (error) {
    res.status(500).json({ message: "Gagal update produk", error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    // Hapus file gambar dari server jika ada
    if (product.image) {
      const imagePath = path.join(__dirname, "../uploads", product.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    await product.destroy();
    res.json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus produk", error: error.message });
  }
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
