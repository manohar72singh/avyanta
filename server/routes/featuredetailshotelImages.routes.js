import express from "express";
import { upload } from "../config/upload.js";
import {
  uploadImages,
  getImagesByHotel,
  deleteImage,
} from "../controllers/featureimagesdetailsController.js";

const router = express.Router();

/* upload multiple */
router.post("/:id/images", upload.array("images", 10), uploadImages);

/* get images */
router.get("/:id/images", getImagesByHotel);

/* delete single */
router.delete("/image/:imageId", deleteImage);

export default router;
