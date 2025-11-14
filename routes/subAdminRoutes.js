const express = require("express");
const router = express.Router();
const subAdminController = require("../controllers/subAdminController");
const { protectSubAdmin } = require("../middleware/subAdminMiddleware");

// --------------------
// SubAdmin Registration & Login
// --------------------
router.post("/register", subAdminController.registerSubAdmin);
router.post("/login", subAdminController.loginSubAdmin);

// --------------------
// SubAdmin Protected Routes (Read-only forms)
// --------------------
router.get("/forms", protectSubAdmin, subAdminController.getForms);

module.exports = router;
