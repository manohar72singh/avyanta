import express from "express";
import {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";
import { upload } from "../config/upload.js";

const router = express.Router();

// ✅ FIXED ("/post" hata diya)
router.get("/", getRooms);
router.get("/:id", getRoomById);

router.post("/", upload.single("image"), createRoom);
router.put("/:id", upload.single("image"), updateRoom);
router.delete("/:id", deleteRoom);

export default router;
