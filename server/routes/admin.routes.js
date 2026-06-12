import express from "express";
import { dashboardStats, getAllUsers } from "../controllers/admin.controller.js";
import { verifyAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/dashboard", verifyAdmin, dashboardStats);
router.get("/users", verifyAdmin, getAllUsers);

export default router;
