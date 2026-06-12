// import multer from "multer";
// import path from "path";
// import fs from "fs";

// const uploadDir = path.join(process.cwd(), "uploads");
// if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadDir);
//   },
//   filename: function (req, file, cb) {
//     const ext = path.extname(file.originalname || "");
//     const base = path.basename(file.originalname || "img", ext).replace(/\s+/g, "-");
//     cb(null, `${base}-${Date.now()}${ext}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const ok = /image\/(jpeg|png|webp|jpg)/.test(file.mimetype);
//   cb(ok ? null : new Error("Only jpg/png/webp allowed"), ok);
// };

// const upload = multer({
//   storage,
//   fileFilter,
//   limits: { fileSize: 15 * 1024 * 1024 }, // 5MB
// });

// // ✅ field name: images (multiple)
// export const uploadHotelImages = upload.array("images", 10);

// // ✅ field name: image (single)
// export const uploadSingleHotelImage = upload.single("image");
import multer from "multer";
import path from "path";

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

// file filter (optional)
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files allowed"), false);
  }
};

// 🔥 MAIN FIX: increase size here
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024, // ✅ 20MB (change as needed)
  },
});

// multiple images
export const uploadHotelImages = upload.array("images", 10);

// single image
export const uploadSingleHotelImage = upload.single("image");