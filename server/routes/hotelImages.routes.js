// import express from "express";
// import {
//   adminListHotelImages,
//   adminAddHotelImages,
//   adminUpdateHotelImage,
//   adminDeleteHotelImage,
//   publicListHotelImages,
// } from "../controllers/hotelImagesController.js";

// import {
//   uploadHotelImages,
//   uploadSingleHotelImage,
// } from "../middleware/uploadHotelImages.js";

// const router = express.Router();

// /* =======================
//   ✅ PUBLIC (no auth)
//   ======================= */

// // ✅ GET: all images of a hotel (public)
// // /api/hotels/:hotelId/images
// router.get("/api/hotels/:hotelId/images", publicListHotelImages);

// /* =======================
//   ✅ ADMIN (auth optional)
//   ======================= */

// // /api/admin/hotels/:hotelId/images
// router.get("/api/admin/hotels/:hotelId/images", adminListHotelImages);

// router.post(
//   "/api/admin/hotels/:hotelId/images",
//   uploadHotelImages, // field: images (multiple)
//   adminAddHotelImages
// );

// router.put(
//   "/api/admin/hotels/:hotelId/images/:imageId",
//   uploadSingleHotelImage, // field: image (single)
//   adminUpdateHotelImage
// );

// router.delete(
//   "/api/admin/hotels/:hotelId/images/:imageId",
//   adminDeleteHotelImage
// );

// export default router;
import express from "express";
import {
  adminListHotelImages,
  adminAddHotelImages,
  adminUpdateHotelImage,
  adminDeleteHotelImage,
  publicListHotelImages,
} from "../controllers/hotelImagesController.js";

import {
  uploadHotelImages,
  uploadSingleHotelImage,
} from "../middleware/uploadHotelImages.js";

const router = express.Router();

/* =======================
   ✅ PUBLIC (no auth)
   ======================= */

// GET: all images of a hotel (public)
router.get("/api/hotels/:hotelId/images", publicListHotelImages);

/* =======================
   ✅ ADMIN (auth optional)
   ======================= */

// GET images
router.get("/api/admin/hotels/:hotelId/images", adminListHotelImages);

/* =======================
   🔥 FIXED POST (MULTIPLE IMAGES)
   ======================= */

router.post(
  "/api/admin/hotels/:hotelId/images",
  (req, res, next) => {
    uploadHotelImages(req, res, function (err) {
      if (err) {
        console.error("UPLOAD ERROR:", err);
        return res.status(400).json({
          success: false,
          message: err.message || "File upload error",
        });
      }
      next();
    });
  },
  adminAddHotelImages
);

/* =======================
   🔥 FIXED PUT (SINGLE IMAGE)
   ======================= */

router.put(
  "/api/admin/hotels/:hotelId/images/:imageId",
  (req, res, next) => {
    uploadSingleHotelImage(req, res, function (err) {
      if (err) {
        console.error("UPLOAD ERROR:", err);
        return res.status(400).json({
          success: false,
          message: err.message || "File upload error",
        });
      }
      next();
    });
  },
  adminUpdateHotelImage
);

/* =======================
   DELETE
   ======================= */

router.delete(
  "/api/admin/hotels/:hotelId/images/:imageId",
  adminDeleteHotelImage
);

export default router;