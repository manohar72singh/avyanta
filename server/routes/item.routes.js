import express from "express";
import {
  createItem,
  getItems,
  updateItem,
  deleteItem,
    getItemStats,

} from "../controllers/item.controller.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();
router.get("/stats", getItemStats);

router.post("/items", upload.single("image"), createItem);
router.get("/items", getItems);
router.put("/items/:id", upload.single("image"), updateItem);
router.delete("/items/:id", deleteItem);

export default router;
