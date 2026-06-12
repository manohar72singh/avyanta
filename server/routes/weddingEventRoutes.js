import express from "express";
import {
  createWeddingEvent,
  getAllWeddingEvents,
  getWeddingEventById,
  updateWeddingEvent,
  deleteWeddingEvent,
} from "../controllers/weddingEventController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("image"), createWeddingEvent);
router.get("/", getAllWeddingEvents);
router.get("/:id", getWeddingEventById);
router.put("/:id", upload.single("image"), updateWeddingEvent);
router.delete("/:id", deleteWeddingEvent);

export default router;
