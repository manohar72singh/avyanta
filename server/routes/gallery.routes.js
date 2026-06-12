import express from "express";
import {
  getGalleryImages,
  addGalleryImage,
  deleteGalleryImage,
} from "../controllers/gallery.controller.js";

import { upload } from "../config/upload.js";

const router = express.Router();

router.get("/", getGalleryImages);

/* VERY IMPORTANT */
router.post("/", upload.single("image"), addGalleryImage);

router.delete("/:id", deleteGalleryImage);

export default router;
