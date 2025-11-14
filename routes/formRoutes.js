const express = require("express");
const router = express.Router();

// Controller Functions
const formController = require("../controllers/formController");

// Middleware (only admin can access protected routes)
const { protectAdmin } = require("../middleware/authMiddleware");

// --------------------
// Public Route (NO LOGIN REQUIRED)
// --------------------
router.post("/", formController.createForm);

// --------------------
// Admin Protected Routes
// --------------------

// Get all forms
router.get("/", protectAdmin, formController.getAllForms);

// Get one form by ID
router.get("/:id", protectAdmin, formController.getFormById);

// Delete form by ID
router.delete("/:id", protectAdmin, formController.deleteForm);

module.exports = router;
