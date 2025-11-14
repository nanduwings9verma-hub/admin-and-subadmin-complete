const ProfessionalForm = require("../models/ProfessionalForm");

// ------------------------------
// 1️⃣ Create / Submit Form (Public)
// ------------------------------
const createForm = async (req, res) => {
  try {
    const {
      name,
      email,
      countryCode,
      phone,
      location,
      subLocation,
      activity,
      howSoon,
      qualification,
      background,
      experience,
      notes
    } = req.body;

    const form = await ProfessionalForm.create({
      name,
      email,
      countryCode,
      phone,
      location,
      subLocation,
      activity,
      howSoon,
      qualification,
      background,
      experience,
      notes
    });

    res.status(201).json({
      message: "Form submitted successfully",
      form
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 2️⃣ Get All Forms (Admin Only)
// ------------------------------
const getAllForms = async (req, res) => {
  try {
    // Admin role check
    if (!req.admin || req.admin.role !== "main-admin") {
      return res.status(403).json({ message: "Forbidden - Admin only" });
    }

    const forms = await ProfessionalForm.find().sort({ createdAt: -1 });

    res.json({
      total: forms.length,
      data: forms
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 3️⃣ Get One Form by ID
// ------------------------------
const getFormById = async (req, res) => {
  try {
    const form = await ProfessionalForm.findById(req.params.id);

    if (!form) {
      return res.status(404).json({ message: "Form not found" });
    }

    res.json(form);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// 4️⃣ Delete Form (Admin Only)
// ------------------------------
const deleteForm = async (req, res) => {
  try {
    // Admin role check
    if (!req.admin || req.admin.role !== "main-admin") {
      return res.status(403).json({ message: "Forbidden - Admin only" });
    }

    const deleted = await ProfessionalForm.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Form not found" });
    }

    res.json({ message: "Form deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------
// Export Methods for Routes
// ------------------------------
module.exports = {
  createForm,
  getAllForms,
  getFormById,
  deleteForm,
};
