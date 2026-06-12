// controllers/roomVillaController.js
import pool from "../config/db.js";

// ================= CREATE =================
export const createRoomVilla = async (req, res) => {
  try {
    const { name, title, description, room_type } = req.body;

    // Single image backward compat
    const image = req.files && req.files.length > 0 ? req.files[0].filename : null;

    // All images as JSON array
    const images = req.files && req.files.length > 0
      ? JSON.stringify(req.files.map((f) => f.filename))
      : null;

    const [result] = await pool.execute(
      "INSERT INTO room_villas (name, title, description, image, images, room_type) VALUES (?, ?, ?, ?, ?, ?)",
      [name, title, description, image, images, room_type || "Deluxe Room"]
    );

    res.status(201).json({
      success: true,
      message: "Room/Villa created",
      id: result.insertId,
    });
  } catch (err) {
    console.error("CREATE ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET ALL =================
export const getAllRoomVillas = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM room_villas ORDER BY id DESC"
    );

    // Parse images JSON for each row
    const parsed = rows.map((r) => ({
      ...r,
      images: r.images ? JSON.parse(r.images) : r.image ? [r.image] : [],
    }));

    res.json(parsed);
  } catch (err) {
    console.error("GET ALL ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET SINGLE =================
export const getRoomVillaById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM room_villas WHERE id = ?",
      [req.params.id]
    );

    if (!rows[0]) return res.json(null);

    const item = {
      ...rows[0],
      images: rows[0].images
        ? JSON.parse(rows[0].images)
        : rows[0].image
        ? [rows[0].image]
        : [],
    };

    res.json(item);
  } catch (err) {
    console.error("GET ONE ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= UPDATE =================
export const updateRoomVilla = async (req, res) => {
  try {
    const { name, title, description, room_type } = req.body;

    let imageCols = "";
    let imageVals = [];

    if (req.files && req.files.length > 0) {
      const image = req.files[0].filename;
      const images = JSON.stringify(req.files.map((f) => f.filename));
      imageCols = ", image=?, images=?";
      imageVals = [image, images];
    }

    const query = `UPDATE room_villas SET name=?, title=?, description=?, room_type=? ${imageCols} WHERE id=?`;
    const values = [name, title, description, room_type || "Deluxe Room", ...imageVals, req.params.id];

    await pool.execute(query, values);

    res.json({ success: true, message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE =================
export const deleteRoomVilla = async (req, res) => {
  try {
    await pool.execute("DELETE FROM room_villas WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};
