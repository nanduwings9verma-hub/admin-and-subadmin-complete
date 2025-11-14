const express = require("express");
const router = express.Router();
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinaryConfig");
const Upload = require("../models/Upload"); // MongoDB model

// Cloudinary storage setup
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "uploads",
    resource_type: "auto",  // auto = images + videos
  },
});

const upload = multer({ storage });

// Controller
const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // Save uploaded file info to DB
    const newUpload = await Upload.create({
      fileUrl: req.file.path,       // Cloudinary URL
      originalName: req.file.originalname,
      uploadedAt: new Date(),
    });

    res.status(201).json({
      message: "File uploaded successfully and saved to DB",
      data: newUpload,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Route
router.post("/", upload.single("file"), uploadFile);

module.exports = router;
