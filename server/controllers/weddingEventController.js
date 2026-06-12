import pool from "../config/db.js";

// ================= CREATE =================
export const createWeddingEvent = async (req, res) => {
  try {
    const { name, title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const [result] = await pool.execute(
      "INSERT INTO wedding_events (name, title, description, image) VALUES (?, ?, ?, ?)",
      [name, title, description, image],
    );

    res.status(201).json({
      success: true,
      message: "Wedding Event created",
      id: result.insertId,
    });
  } catch (err) {
    console.error("CREATE WEDDING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET ALL =================
export const getAllWeddingEvents = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM wedding_events ORDER BY id DESC",
    );
    res.json(rows);
  } catch (err) {
    console.error("GET ALL WEDDING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET SINGLE =================
export const getWeddingEventById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM wedding_events WHERE id = ?",
      [req.params.id],
    );
    res.json(rows[0] || null);
  } catch (err) {
    console.error("GET ONE WEDDING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= UPDATE =================
export const updateWeddingEvent = async (req, res) => {
  try {
    const { name, title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    let query = `
      UPDATE wedding_events 
      SET name=?, title=?, description=? ${image ? ", image=?" : ""}
      WHERE id=?
    `;

    let values = image
      ? [name, title, description, image, req.params.id]
      : [name, title, description, req.params.id];

    await pool.execute(query, values);
    res.json({ success: true, message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE WEDDING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE =================
export const deleteWeddingEvent = async (req, res) => {
  try {
    await pool.execute("DELETE FROM wedding_events WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE WEDDING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};
