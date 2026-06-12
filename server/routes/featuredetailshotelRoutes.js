import express from "express";
import {upload }from "../config/upload.js";
import {
  getHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
  uploadImages,
} from "../controllers/featurehoteldetailsController.js";

const router = express.Router();

router.get("/", getHotels);
router.get("/:id", getHotelById);

router.post("/", upload.single("image"), createHotel);
router.put("/:id", upload.single("image"), updateHotel);

router.delete("/:id", deleteHotel);

router.post("/:id/images", upload.array("images", 10), uploadImages);

export default router;
