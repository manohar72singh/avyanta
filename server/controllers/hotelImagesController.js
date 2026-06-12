import pool from "../config/db.js";
import fs from "fs";
import path from "path";

const normalizeUrl = (u) => (u ? String(u).trim() : "");
const isUploadPath = (u) => u && u.startsWith("/uploads/");

const deleteIfUpload = (image_url) => {
  try {
    if (isUploadPath(image_url)) {
      const diskPath = path.join(process.cwd(), image_url.replace("/", ""));
      fs.unlink(diskPath, () => {});
    }
  } catch (e) {}
};

/* =========================
   ✅ PUBLIC
   ========================= */

// GET /api/hotels/:hotelId/images
export const publicListHotelImages = async (req, res) => {
  try {
    const { hotelId } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, hotel_id, image_url, created_at
       FROM hotel_images
       WHERE hotel_id = ?
       ORDER BY id DESC`,
      [hotelId]
    );

    return res.json({ images: rows });
  } catch (err) {
    console.error("PUBLIC_LIST_HOTEL_IMAGES:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

/* =========================
   ✅ ADMIN CRUD
   ========================= */

// GET /api/admin/hotels/:hotelId/images
export const adminListHotelImages = async (req, res) => {
  try {
    const { hotelId } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, hotel_id, image_url, created_at
       FROM hotel_images
       WHERE hotel_id = ?
       ORDER BY id DESC`,
      [hotelId]
    );

    return res.json({ images: rows });
  } catch (err) {
    console.error("ADMIN_LIST_HOTEL_IMAGES:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// POST /api/admin/hotels/:hotelId/images
// supports: files[] field name "images" + URLs as image_urls[]
export const adminAddHotelImages = async (req, res) => {
  try {
    const { hotelId } = req.params;

    // check hotel exists
    const [h] = await pool.execute(
      "SELECT id FROM hotels WHERE id=? LIMIT 1",
      [hotelId]
    );
    if (!h.length) return res.status(404).json({ message: "Hotel not found." });

    const urlsFromFiles = (req.files || []).map(
      (f) => `/uploads/${f.filename}`
    );

    const urlsFromBody = []
      .concat(req.body?.image_urls || [])
      .concat(req.body?.["image_urls[]"] || [])
      .map(normalizeUrl)
      .filter(Boolean);

    const allUrls = [...urlsFromFiles, ...urlsFromBody];

    if (!allUrls.length) {
      return res.status(400).json({ message: "No images provided." });
    }

    // bulk insert
    const values = allUrls.map((u) => [Number(hotelId), u]);

    await pool.query(
      `INSERT INTO hotel_images (hotel_id, image_url) VALUES ?`,
      [values]
    );

    return res.status(201).json({ message: "Images added successfully." });
  } catch (err) {
    console.error("ADMIN_ADD_HOTEL_IMAGES:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// PUT /api/admin/hotels/:hotelId/images/:imageId
// supports: single file field "image" OR body.image_url
export const adminUpdateHotelImage = async (req, res) => {
  try {
    const { hotelId, imageId } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, image_url FROM hotel_images
       WHERE id=? AND hotel_id=? LIMIT 1`,
      [imageId, hotelId]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Image not found." });
    }

    const oldUrl = rows[0].image_url;

    let newUrl = "";

    if (req.file) {
      newUrl = `/uploads/${req.file.filename}`;
      deleteIfUpload(oldUrl);
    } else if (typeof req.body.image_url === "string") {
      newUrl = normalizeUrl(req.body.image_url);
    }

    if (!newUrl) {
      return res.status(400).json({ message: "New image not provided." });
    }

    await pool.execute(
      `UPDATE hotel_images SET image_url=? WHERE id=? AND hotel_id=?`,
      [newUrl, imageId, hotelId]
    );

    return res.json({ message: "Image updated successfully." });
  } catch (err) {
    console.error("ADMIN_UPDATE_HOTEL_IMAGE:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// DELETE /api/admin/hotels/:hotelId/images/:imageId
export const adminDeleteHotelImage = async (req, res) => {
  try {
    const { hotelId, imageId } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, image_url FROM hotel_images
       WHERE id=? AND hotel_id=? LIMIT 1`,
      [imageId, hotelId]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Image not found." });
    }

    const image_url = rows[0].image_url;

    await pool.execute(
      `DELETE FROM hotel_images WHERE id=? AND hotel_id=?`,
      [imageId, hotelId]
    );

    deleteIfUpload(image_url);

    return res.json({ message: "Image deleted successfully." });
  } catch (err) {
    console.error("ADMIN_DELETE_HOTEL_IMAGE:", err);
    return res.status(500).json({ message: "Server error." });
  }
};
