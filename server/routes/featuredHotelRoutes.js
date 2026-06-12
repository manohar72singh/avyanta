import express from "express";
import {
  getFeaturedHotels,
  getFeaturedHotelById,
  createFeaturedHotel,
  updateFeaturedHotel,
  deleteFeaturedHotel,
} from "../controllers/featuredHotelController.js";
import { upload } from "../config/upload.js";

const router = express.Router();

// GET all hotels
router.get("/", getFeaturedHotels);

// GET single hotel by ID
router.get("/:id", getFeaturedHotelById);

// POST new hotel with image upload
router.post("/", upload.single("image"), createFeaturedHotel);

// PUT update hotel with optional image
router.put("/:id", upload.single("image"), updateFeaturedHotel);

// DELETE hotel
router.delete("/:id", deleteFeaturedHotel);

export default router;
