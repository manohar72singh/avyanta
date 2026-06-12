import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.routes.js";
import hotelRoutes from "./routes/hotel.routes.js";
import hotelImagesRoutes from "./routes/hotelImages.routes.js";
import enquiryRoutes from "./routes/enquiry.routes.js";
import adminDashboardRoutes from "./routes/adminDashboardRoutes.js";
import featuredHotelRoutes from "./routes/featuredHotelRoutes.js";
import featuredetailshotelRoutes from "./routes/featuredetailshotelRoutes.js";
import featuredetailshotelImages from "./routes/featuredetailshotelImages.routes.js";
import galleryRoutes from "./routes/gallery.routes.js";
import roomRoutes from "./routes/roomRoutes.js";
import hotelBookingRoutes from "./routes/hotelBookingRoutes.js";
import allroomRoutess from "./routes/allroomRoutes.js";
import roomVillaRoutes from "./routes/roomVillaRoutes.js";
import diningRoutes from "./routes/diningRoutes.js";
import weddingEventRoutes from "./routes/weddingEventRoutes.js";
import offersRoutes from "./routes/offersRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";

dotenv.config();

const app = express();

// middlewares
const corsOptions = {
  origin: process.env.FRONTEND_URL || "*", // Use FRONTEND_URL in production, fallback to * for dev
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());

// fix __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/api/my-blogs", blogRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", hotelRoutes);
app.use(hotelImagesRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/featuredhotels", featuredHotelRoutes);
app.use("/api/featuredetailshotels", featuredetailshotelRoutes);
app.use("/api/featuredetailshotelsimage", featuredetailshotelImages);
app.use("/api/gallery", galleryRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/hotel-bookings", hotelBookingRoutes);
app.use("/api/allrooms", allroomRoutess);
app.use("/api/room-villas", roomVillaRoutes);
app.use("/api/dining", diningRoutes);
app.use("/api/wedding-events", weddingEventRoutes);
app.use("/api/offers", offersRoutes);
app.use("/api/settings", settingsRoutes);

app.get("/", (req, res) => {
  res.send("Server running ✅");
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

const PORT = process.env.PORT || 5026;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
