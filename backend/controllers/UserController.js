const { User } = require("../models");
const bcrypt = require("bcryptjs");

const getAllUsers = async (req, res) => {
  try {
    // Exclude password dari response
    const users = await User.findAll({ attributes: { exclude: ["password"] } });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ["password"] } });
    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { nama, email, password, role } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ nama, email, password: hashedPassword, role });
    res.status(201).json({ message: "User berhasil dibuat", user: { id: user.id, nama: user.nama, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: "Gagal membuat user", error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { nama, email, role, password } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    user.nama = nama || user.nama;
    user.email = email || user.email;
    user.role = role || user.role;

    // Hash password baru jika dikirim
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();
    res.json({ message: "User berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: "Gagal update user", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    await user.destroy();
    res.json({ message: "User berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus user", error: error.message });
  }
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
