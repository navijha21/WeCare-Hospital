const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const token = authHeader.substring(7);
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token." });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required." });
  }

  next();
}

function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    try {
      const token = authHeader.substring(7);
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      // Ignore invalid token in optional auth
    }
  }

  next();
}

function requireDoctorOrAdmin(req, res, next) {
  if (!req.user || (req.user.role !== "doctor" && req.user.role !== "admin")) {
    return res.status(403).json({ message: "Doctor or Admin access required." });
  }

  next();
}

module.exports = { requireAuth, requireAdmin, requireDoctorOrAdmin, optionalAuth };