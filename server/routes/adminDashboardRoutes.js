// routes/adminDashboardRoutes.js
import express from "express";
import { adminDashboardStats, adminDashboardLatest } from "../controllers/dashboardController.js";
import { protect, restrictTo } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/stats", protect, restrictTo("admin"), adminDashboardStats);
router.get("/latest", protect, restrictTo("admin"), adminDashboardLatest);

export default router;
