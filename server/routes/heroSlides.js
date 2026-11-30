import express from "express";
import HeroSlide from "../models/HeroSlide.js";
import cloudinary from "../config/cloudinary.js";
import upload from "../middleware/heroUpload.js";

const router = express.Router();

// GET - Get all slides for admin
router.get("/", async (req, res) => {
  try {
    const slides = await HeroSlide.find().sort({ order: 1, createdAt: 1 });

    res.json(slides);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch hero slides",
    });
  }
});

// GET - Get active slides for frontend
router.get("/active", async (req, res) => {
  try {
    const slides = await HeroSlide.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 });

    res.json(slides);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch active slides",
    });
  }
});

// POST - Add a slide
router.post("/", async (req, res) => {
  try {
    const slide = await HeroSlide.create(req.body);

    res.status(201).json(slide);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to create slide",
    });
  }
});

// PUT - Update a slide
router.put("/:id", async (req, res) => {
  try {
    const slide = await HeroSlide.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!slide) {
      return res.status(404).json({
        message: "Slide not found",
      });
    }

    res.json(slide);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to update slide",
    });
  }
});

// DELETE - Delete a slide
router.delete("/:id", async (req, res) => {
  try {
    const slide = await HeroSlide.findByIdAndDelete(req.params.id);

    if (!slide) {
      return res.status(404).json({
        message: "Slide not found",
      });
    }

    res.json({
      message: "Slide deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete slide",
    });
  }
});

router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "marcys-academy/hero-slides",
          resource_type: "image",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.end(req.file.buffer);
    });

    res.json({
      image: uploadResult.secure_url,
      publicId: uploadResult.public_id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Image upload failed",
    });
  }
});

export default router;