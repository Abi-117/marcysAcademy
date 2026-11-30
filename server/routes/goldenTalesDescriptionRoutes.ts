
import express from "express";
import GoldenTalesDescription from "../models/GoldenTalesDescription";

// Change these imports to your existing middleware
import adminAuth from "../middleware/adminAuth";
import upload from "../middleware/upload";

const router = express.Router();

// PUBLIC - Fetch description content
router.get("/", async (_req, res) => {
  try {
    let data = await GoldenTalesDescription.findOne();

    if (!data) {
      data = await GoldenTalesDescription.create({});
    }

    res.json(data);
  } catch (error) {
    console.error("Golden Tales Description fetch error:", error);
    res.status(500).json({ message: "Failed to fetch content" });
  }
});

// ADMIN - Update content and upload image
router.put("/", adminAuth, upload.single("image"), async (req, res) => {
  try {
    let data = await GoldenTalesDescription.findOne();

    if (!data) {
      data = new GoldenTalesDescription();
    }

    if (req.file) {
      // Cloudinary middleware should provide the uploaded image URL
      const uploadedFile = req.file as any;

      data.image =
        uploadedFile.path ||
        uploadedFile.secure_url ||
        uploadedFile.url ||
        data.image;
    }

    if (req.body.heading !== undefined)
      data.heading = req.body.heading;

    if (req.body.description1 !== undefined)
      data.description1 = req.body.description1;

    if (req.body.description2 !== undefined)
      data.description2 = req.body.description2;

    if (req.body.description3 !== undefined)
      data.description3 = req.body.description3;

    if (req.body.buttonText !== undefined)
      data.buttonText = req.body.buttonText;

    if (req.body.phone !== undefined)
      data.phone = req.body.phone;

    if (req.body.isActive !== undefined)
      data.isActive = req.body.isActive === "true";

    await data.save();

    res.json({
      message: "Golden Tales Description updated successfully",
      data,
    });
  } catch (error) {
    console.error("Golden Tales Description update error:", error);
    res.status(500).json({ message: "Failed to update content" });
  }
});

export default router;
