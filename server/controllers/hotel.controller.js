import pool from "../config/db.js";
import fs from "fs";
import path from "path";

const safeInt = (v, d) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : d;
};

const toBoolInt = (v) => {
  // Accept: 1/0, "1"/"0", true/false, "true"/"false", "on"
  if (v === 1 || v === "1" || v === true || v === "true" || v === "on") return 1;
  return 0;
};

// ✅ string me NULL/undefined ko "" karo (but keep "" as "")
const toStr = (v) => (v == null ? "" : String(v));

// ✅ int me NULL/"" ko 0 karo
const toInt0 = (v) => {
  if (v === "" || v == null) return 0;
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : 0;
};

/* =========================================================
   ✅ PUBLIC
   ========================================================= */

// ✅ GET /api/hotels  (active only)
export const listHotelsPublic = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT id, name, city, address, price_per_night, rating, image_url, description,
              bed_type, max_guests, has_breakfast, has_wifi, has_parking, check_in, check_out
       FROM hotels
       WHERE is_active = 1
       ORDER BY id DESC`
    );

    return res.json({ hotels: rows });
  } catch (err) {
    console.error("PUBLIC_LIST_HOTELS:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// ✅ GET /api/hotels/:id  (active only)
export const getHotelPublicById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, name, city, address, price_per_night, rating, image_url, description,
              bed_type, max_guests, has_breakfast, has_wifi, has_parking, check_in, check_out
       FROM hotels
       WHERE id = ? AND is_active = 1
       LIMIT 1`,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Hotel not found." });
    }

    return res.json({ hotel: rows[0] });
  } catch (err) {
    console.error("PUBLIC_HOTEL_BY_ID:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

/* =========================================================
   ✅ ADMIN (pagination + search + upload + CRUD)
   ========================================================= */

// GET /api/admin/hotels?page=1&limit=10&q=delhi&active=1
export const adminListHotels = async (req, res) => {
  try {
    const page = safeInt(req.query.page, 1);
    const limit = safeInt(req.query.limit, 10);
    const q = (req.query.q || "").trim();
    const active = req.query.active; // "1" | "0" | undefined

    const offset = (page - 1) * limit;

    const where = [];
    const params = [];

    if (q) {
      where.push("(name LIKE ? OR city LIKE ? OR bed_type LIKE ?)");
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }

    if (active === "1" || active === "0") {
      where.push("is_active = ?");
      params.push(Number(active));
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total FROM hotels ${whereSql}`,
      params
    );
    const total = Number(countRows?.[0]?.total || 0);

    // ✅ LIMIT/OFFSET direct add (mysql2 prepared stmt issue)
    const sql = `
      SELECT id, name, city, address, price_per_night, rating, image_url, description,
             bed_type, max_guests, has_breakfast, has_wifi, has_parking, check_in, check_out,
             is_active, created_at, updated_at
      FROM hotels
      ${whereSql}
      ORDER BY id DESC
      LIMIT ${Number(offset)}, ${Number(limit)}
    `;

    const [rows] = await pool.execute(sql, params);

    return res.json({
      hotels: rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (err) {
    console.error("ADMIN_LIST_HOTELS:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// POST /api/admin/hotels
export const adminCreateHotel = async (req, res) => {
  try {
    const {
      name,
      city,
      address = "",
      price_per_night = 0,
      rating = 0,
      description = "",

      bed_type = "",
      max_guests = "",
      has_breakfast = "0",
      has_wifi = "0",
      has_parking = "0",
      check_in = "",
      check_out = "",

      is_active = "1",
    } = req.body;

    if (!name || !city) {
      return res.status(400).json({ message: "Name and City are required." });
    }

    const image_url = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.image_url || "";

    const [result] = await pool.execute(
      `INSERT INTO hotels
       (name, city, address, price_per_night, rating, image_url, description,
        bed_type, max_guests, has_breakfast, has_wifi, has_parking, check_in, check_out,
        is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        city,
        address,
        Number(price_per_night),
        Number(rating),
        image_url,
        description,

        toStr(bed_type),
        toInt0(max_guests),
        toBoolInt(has_breakfast),
        toBoolInt(has_wifi),
        toBoolInt(has_parking),
        toStr(check_in),
        toStr(check_out),

        String(is_active) === "1" ? 1 : 0,
      ]
    );

    return res.status(201).json({
      message: "Hotel created successfully.",
      id: result.insertId,
    });
  } catch (err) {
    console.error("ADMIN_CREATE_HOTEL:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// PUT /api/admin/hotels/:id
export const adminUpdateHotel = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      city,
      address = "",
      price_per_night = 0,
      rating = 0,
      description = "",

      bed_type = "",
      max_guests = "",
      has_breakfast = "0",
      has_wifi = "0",
      has_parking = "0",
      check_in = "",
      check_out = "",

      is_active = "1",
    } = req.body;

    if (!name || !city) {
      return res.status(400).json({ message: "Name and City are required." });
    }

    const [oldRows] = await pool.execute(
      "SELECT image_url FROM hotels WHERE id=? LIMIT 1",
      [id]
    );

    if (!oldRows.length) {
      return res.status(404).json({ message: "Hotel not found." });
    }

    let image_url = oldRows[0].image_url || "";

    // ✅ new upload
    if (req.file) {
      const newPath = `/uploads/${req.file.filename}`;

      if (image_url && image_url.startsWith("/uploads/")) {
        const diskPath = path.join(process.cwd(), image_url.replace("/", ""));
        fs.unlink(diskPath, () => {});
      }

      image_url = newPath;
    } else if (typeof req.body.image_url === "string") {
      image_url = req.body.image_url;
    }

    await pool.execute(
      `UPDATE hotels
       SET name=?, city=?, address=?, price_per_night=?, rating=?,
           image_url=?, description=?,

           bed_type=?, max_guests=?, has_breakfast=?, has_wifi=?, has_parking=?,
           check_in=?, check_out=?,

           is_active=?
       WHERE id=?`,
      [
        name,
        city,
        address,
        Number(price_per_night),
        Number(rating),
        image_url,
        description,

        toStr(bed_type),
        toInt0(max_guests),
        toBoolInt(has_breakfast),
        toBoolInt(has_wifi),
        toBoolInt(has_parking),
        toStr(check_in),
        toStr(check_out),

        String(is_active) === "1" ? 1 : 0,
        id,
      ]
    );

    return res.json({ message: "Hotel updated successfully." });
  } catch (err) {
    console.error("ADMIN_UPDATE_HOTEL:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// DELETE /api/admin/hotels/:id
export const adminDeleteHotel = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      "SELECT image_url FROM hotels WHERE id=? LIMIT 1",
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Hotel not found." });
    }

    const image_url = rows[0].image_url || "";

    await pool.execute("DELETE FROM hotels WHERE id=?", [id]);

    if (image_url && image_url.startsWith("/uploads/")) {
      const diskPath = path.join(process.cwd(), image_url.replace("/", ""));
      fs.unlink(diskPath, () => {});
    }

    return res.json({ message: "Hotel deleted successfully." });
  } catch (err) {
    console.error("ADMIN_DELETE_HOTEL:", err);
    return res.status(500).json({ message: "Server error." });
  }
};
