import pool from "../config/db.js";

// ================= CREATE =================
export const createOffer = async (req, res) => {
  try {
    const { name, title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const [result] = await pool.execute(
      "INSERT INTO offers (name, title, description, image) VALUES (?, ?, ?, ?)",
      [name, title, description, image],
    );

    res.status(201).json({
      success: true,
      message: "Offer created",
      id: result.insertId,
    });
  } catch (err) {
    console.error("CREATE OFFER ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET ALL =================
export const getAllOffers = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM offers ORDER BY id DESC",
    );
    res.json(rows);
  } catch (err) {
    console.error("GET ALL OFFERS ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET SINGLE =================
export const getOfferById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM offers WHERE id = ?",
      [req.params.id],
    );
    res.json(rows[0] || null);
  } catch (err) {
    console.error("GET ONE OFFER ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= UPDATE =================
export const updateOffer = async (req, res) => {
  try {
    const { name, title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    let query = `
      UPDATE offers 
      SET name=?, title=?, description=? ${image ? ", image=?" : ""}
      WHERE id=?
    `;

    let values = image
      ? [name, title, description, image, req.params.id]
      : [name, title, description, req.params.id];

    await pool.execute(query, values);
    res.json({ success: true, message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE OFFER ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE =================
export const deleteOffer = async (req, res) => {
  try {
    await pool.execute("DELETE FROM offers WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE OFFER ERROR 👉", err);
    res.status(500).json({ error: err.message });
  }
};
