const express = require("express");
const router = express.Router();
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinaryConfig");
const Upload = require("../models/Upload");   // ✔ Correct model

// -------------------------------
// 1️⃣ Cloudinary Storage Setup
// -------------------------------
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "uploads",        // folder name in Cloudinary
    resource_type: "auto",    // image + video
  },
});

// -------------------------------
// 2️⃣ Multer Upload Instance
// -------------------------------
const upload = multer({ storage });

// -------------------------------
// 3️⃣ UPLOAD FILE
// -------------------------------
router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const { title, category, description } = req.body;

    const newUpload = await Upload.create({
      title: title || "",
      category: category || "",
      description: description || "",
      url: req.file.path,
      originalName: req.file.originalname,
    });

    res.json({
      message: "File uploaded successfully",
      data: newUpload,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Upload error" });
  }
});

// -------------------------------
// 4️⃣ EDIT UPLOAD DETAILS
// -------------------------------
router.put("/edit/:id", async (req, res) => {
  try {
    const { title, category, description } = req.body;

    const updated = await Upload.findByIdAndUpdate(
      req.params.id,
      { title, category, description },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json({
      message: "Updated successfully",
      data: updated,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------------------
// 5️⃣ GET ALL UPLOADED FILES
// -------------------------------
router.get("/all", async (req, res) => {
  try {
    const files = await Upload.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    res.status(500).json({ message: "Error fetching uploads" });
  }
});

// -------------------------------
// 6️⃣ DELETE FILE
// -------------------------------
router.delete("/delete/:id", async (req, res) => {
  try {
    const deleted = await Upload.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
