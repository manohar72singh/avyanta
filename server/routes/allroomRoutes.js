import express from "express";
import {
  getRooms,
  getRoomsByHotelId,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom
} from "../controllers/allroomController.js";
import { upload } from "../config/upload.js";

const router = express.Router();

// All rooms
router.get("/", getRooms);

// Rooms by hotel
router.get("/hotel/:hotel_id", getRoomsByHotelId);

// Single room
router.get("/:id", getRoomById);

// Create room (with image upload)
router.post("/", upload.single("image"), createRoom);

// Update room
router.put("/:id", upload.single("image"), updateRoom);

// Delete room
router.delete("/:id", deleteRoom);

export default router;
