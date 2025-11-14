const Admin = require("../models/Admin");
const ProfessionalForm = require("../models/ProfessionalForm");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// ------------------------------
// 1️⃣ Register Main Admin
// ------------------------------
exports.registerAdmin = async (req, res) => {
  try {
    // Check if ANY main admin exists
    const existingAdmin = await Admin.findOne({ role: "main-admin" });

    // ---------- FIXED ----------
    // Delete old admin if exists (optional, only for dev/testing)
    if (existingAdmin) {
      await Admin.findByIdAndDelete(existingAdmin._id);
    }
    // ---------------------------

    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    const admin = await Admin.create({
      username: req.body.username,
      password: hashedPassword,
      role: "main-admin",
    });

    res.status(201).json({
      message: "Admin registered successfully",
      admin: {
        id: admin._id,
        username: admin.username,
        role: admin.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 2️⃣ Login Main Admin
// ----------------------
exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username, role: "main-admin" });
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    // ✅ Update DB to mark as logged in
    admin.isLoggedIn = true;
    await admin.save();

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    res.json({
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        role: admin.role,
        isLoggedIn: admin.isLoggedIn // optional, Postman ke liye
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ------------------------------
// 3️⃣ Logout Main Admin
// ------------------------------
exports.logoutAdmin = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(400).json({ message: "Already logged out" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    if (admin) {
      admin.isLoggedIn = false; // DB me logout mark
      await admin.save();
    }

    res.clearCookie("token");
    res.json({ message: "Logged out" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 4️⃣ Get All Forms (Admin Only)
// ------------------------------
exports.getForms = async (req, res) => {
  try {
    if (!req.admin || req.admin.role !== "main-admin")
      return res.status(403).json({ message: "Forbidden" });

    const forms = await ProfessionalForm.find().sort({ createdAt: -1 });
    res.json({ total: forms.length, data: forms });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 5️⃣ Delete Form (Admin Only)
// ------------------------------
exports.deleteForm = async (req, res) => {
  try {
    if (!req.admin || req.admin.role !== "main-admin")
      return res.status(403).json({ message: "Forbidden" });

    const deleted = await ProfessionalForm.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Form not found" });

    res.json({ message: "Form deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
