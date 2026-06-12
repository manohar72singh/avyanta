import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("image"), createBlog);
router.get("/", getAllBlogs);

// ✅ IMPORTANT (slug route first)
router.get("/slug/:slug", getBlogBySlug);

router.get("/:id", getBlogById);

router.put("/:id", upload.single("image"), updateBlog);
router.delete("/:id", deleteBlog);

export default router;
