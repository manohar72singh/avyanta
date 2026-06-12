import pool from "../config/db.js";

// ================= CREATE =================
export const createDining = async (req, res) => {
  try {
    const { name, title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const [result] = await pool.execute(
      "INSERT INTO dining (name, title, description, image) VALUES (?, ?, ?, ?)",
      [name, title, description, image],
    );

    res.status(201).json({
      success: true,
      message: "Dining created",
      id: result.insertId,
    });
  } catch (err) {
    console.error("CREATE DINING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET ALL =================
export const getAllDining = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM dining ORDER BY id DESC",
    );
    res.json(rows);
  } catch (err) {
    console.error("GET ALL DINING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET SINGLE =================
export const getDiningById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM dining WHERE id = ?",
      [req.params.id],
    );
    res.json(rows[0] || null);
  } catch (err) {
    console.error("GET ONE DINING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= UPDATE =================
export const updateDining = async (req, res) => {
  try {
    const { name, title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    let query = `
      UPDATE dining 
      SET name=?, title=?, description=? ${image ? ", image=?" : ""}
      WHERE id=?
    `;

    let values = image
      ? [name, title, description, image, req.params.id]
      : [name, title, description, req.params.id];

    await pool.execute(query, values);
    res.json({ success: true, message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE DINING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE =================
export const deleteDining = async (req, res) => {
  try {
    await pool.execute("DELETE FROM dining WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE DINING ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};
