import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { upload } from "../config/upload.js";
import {
  adminListHotels,
  adminCreateHotel,
  adminUpdateHotel,
  adminDeleteHotel,
   listHotelsPublic,getHotelPublicById
} from "../controllers/hotel.controller.js";

const router = Router();

/* ---------------- PUBLIC ---------------- */
router.get("/hotels", listHotelsPublic);

// ✅ IMPORTANT: THIS ROUTE FIXES /api/hotels/2
router.get("/hotels/:id", getHotelPublicById);

/* ---------------- ADMIN ---------------- */
router.get("/admin/hotels", requireAuth, adminListHotels);
router.post("/admin/hotels", requireAuth, upload.single("image"), adminCreateHotel);
router.put("/admin/hotels/:id", requireAuth, upload.single("image"), adminUpdateHotel);
router.delete("/admin/hotels/:id", requireAuth, adminDeleteHotel);

export default router;
