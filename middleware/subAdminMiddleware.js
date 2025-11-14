const jwt = require("jsonwebtoken");
const SubAdmin = require("../models/SubAdmin");
require("dotenv").config();

const protectSubAdmin = async (req, res, next) => {
  const token =
    req.cookies?.token ||
    (req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer") &&
      req.headers.authorization.split(" ")[1]);

  if (!token) return res.status(401).json({ message: "No token found" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const subadmin = await SubAdmin.findById(decoded.id);
    if (!subadmin) return res.status(401).json({ message: "Not authorized" });

    req.subadmin = subadmin;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { protectSubAdmin };
