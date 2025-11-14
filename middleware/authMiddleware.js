const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin"); // Make sure Admin model exist
require("dotenv").config();

// Helper function to get token from cookies or headers
const getToken = (req) => {
  if (req.cookies?.token) return req.cookies.token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    return req.headers.authorization.split(" ")[1];
  }
  return null;
};

// Protect main admin routes
const protectAdmin = async (req, res, next) => {
  const token = getToken(req);
  if (!token) {
    return res.status(401).json({ message: "No token found" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      return res.status(401).json({ message: "Not authorized" });
    }

    req.admin = admin; // attach admin to request
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { protectAdmin };
