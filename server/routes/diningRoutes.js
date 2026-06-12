import express from "express";
import {
  createDining,
  getAllDining,
  getDiningById,
  updateDining,
  deleteDining,
} from "../controllers/diningController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("image"), createDining);
router.get("/", getAllDining);
router.get("/:id", getDiningById);
router.put("/:id", upload.single("image"), updateDining);
router.delete("/:id", deleteDining);

export default router;
