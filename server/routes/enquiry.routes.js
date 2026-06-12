import express from "express";
import {
  createEnquiry,
  listEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
} from "../controllers/enquiry.controller.js";

const router = express.Router();

// Public
router.post("/", createEnquiry);

// Admin (later you can protect with auth middleware)
router.get("/", listEnquiries);
router.get("/:id", getEnquiryById);
router.patch("/:id/status", updateEnquiryStatus);

export default router;
