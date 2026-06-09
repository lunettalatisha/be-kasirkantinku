// Middleware otorisasi berbasis role, dipanggil setelah authenticate
const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Akses terlarang, role tidak diizinkan" });
    }
    next();
  };
};

module.exports = { authorizeRole };
