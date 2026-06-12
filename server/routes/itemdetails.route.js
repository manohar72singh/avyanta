import express from "express";
import multer from "multer";
import {
  createItem,
  getItems,
  deleteItem,
  addItemDetail,
  getItemDetailsByItem,
  updateItemDetail,
  deleteItemDetail
} from "../controllers/itemdetails.controller.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/items", createItem);
router.get("/items", getItems);
router.delete("/items/:id", deleteItem);

router.post("/item-details", upload.single("image"), addItemDetail);
router.get("/item-details/:item_id", getItemDetailsByItem);
router.put("/item-details/:id", upload.single("image"), updateItemDetail);
router.delete("/item-details/:id", deleteItemDetail);

export default router;
