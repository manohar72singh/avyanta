import express from "express";
import {
  createRoomVilla,
  getAllRoomVillas,
  getRoomVillaById,
  updateRoomVilla,
  deleteRoomVilla,
} from "../controllers/roomVillaController.js";

import { upload } from "../middleware/upload.js";

const router = express.Router();

// Multiple images support (up to 10)
router.post("/", upload.array("images", 10), createRoomVilla);
router.get("/", getAllRoomVillas);
router.get("/:id", getRoomVillaById);
router.put("/:id", upload.array("images", 10), updateRoomVilla);
router.delete("/:id", deleteRoomVilla);

export default router;
