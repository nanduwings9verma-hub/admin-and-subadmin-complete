const SubAdmin = require("../models/SubAdmin");
const ProfessionalForm = require("../models/ProfessionalForm");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// ------------------------------
// Register SubAdmin
// ------------------------------
exports.registerSubAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "Username & password required" });

    const existing = await SubAdmin.findOne({ username });
    if (existing)
      return res.status(400).json({ message: "SubAdmin already exists" });

    const subadmin = await SubAdmin.create({ username, password });
    res.status(201).json({
      message: "SubAdmin registered successfully",
      subadmin: { id: subadmin._id, username: subadmin.username, role: subadmin.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// Login SubAdmin
// ------------------------------
exports.loginSubAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const subadmin = await SubAdmin.findOne({ username });
    if (!subadmin)
      return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, subadmin.password);
    if (!match)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: subadmin._id, role: subadmin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, { httpOnly: true, maxAge: 24*60*60*1000, sameSite: "lax" });

    res.json({
      message: "Login successful",
      token,
      subadmin: { id: subadmin._id, username: subadmin.username, role: subadmin.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// Get ProfessionalForm Data (Read-only)
// ------------------------------
exports.getForms = async (req, res) => {
  try {
    if (!req.subadmin) return res.status(403).json({ message: "Forbidden" });

    const forms = await ProfessionalForm.find().sort({ createdAt: -1 });
    res.json({ total: forms.length, data: forms });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
