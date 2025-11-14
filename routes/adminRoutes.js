const express = require("express");
const router = express.Router();

// Controllers
const adminController = require("../controllers/adminController");

// Middleware (main admin only)
const { protectAdmin } = require("../middleware/authMiddleware"); // <-- named export

// --------------------
// Admin Routes
// --------------------

// Register new main admin
router.post("/register", adminController.registerAdmin);

// Login main admin
router.post("/login", adminController.loginAdmin);

// Logout main admin
router.post("/logout", adminController.logoutAdmin);

// Get all forms (protected)
router.get("/forms", protectAdmin, adminController.getForms);

// Delete a form by ID (protected)
router.delete("/forms/:id", protectAdmin, adminController.deleteForm);

module.exports = router;
