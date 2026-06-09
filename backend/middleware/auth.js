const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    return res.status(401).json({ message: "Akses ditolak, token tidak tersedia" });
  }

  const token = authHeader.split(" ")[1]; // Format: "Bearer <token>"
  if (!token) {
    return res.status(401).json({ message: "Akses ditolak, format token salah" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Simpan data user ke request untuk digunakan controller
    next();
  } catch (error) {
    res.status(400).json({ message: "Token tidak valid" });
  }
};

module.exports = { authenticate };
