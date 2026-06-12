import express from "express";
import {
  createOffer,
  getAllOffers,
  getOfferById,
  updateOffer,
  deleteOffer,
} from "../controllers/offersController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("image"), createOffer);
router.get("/", getAllOffers);
router.get("/:id", getOfferById);
router.put("/:id", upload.single("image"), updateOffer);
router.delete("/:id", deleteOffer);

export default router;
