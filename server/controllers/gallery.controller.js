import db from "../config/db.js";

/* ================= GET ================= */
export const getGalleryImages = async (req, res) => {
  try {
    const { category } = req.query;

    let sql = "SELECT * FROM gallery_images ORDER BY id DESC";
    let params = [];

    if (category && category !== "All") {
      sql =
        "SELECT * FROM gallery_images WHERE category=? ORDER BY id DESC";
      params = [category];
    }

    const [rows] = await db.query(sql, params);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fetch failed" });
  }
};

/* ================= ADD (FILE UPLOAD) ================= */
export const addGalleryImage = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!req.file)
      return res.status(400).json({ message: "Image required" });

    const { title, category } = req.body;

const image_url = `/uploads/${req.file.filename}`;

    await db.query(
      "INSERT INTO gallery_images (title, category, image_url) VALUES (?,?,?)",
      [title, category, image_url]
    );

    res.json({ message: "Uploaded successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Insert failed" });
  }
};

/* ================= DELETE ================= */
export const deleteGalleryImage = async (req, res) => {
  try {
    await db.query("DELETE FROM gallery_images WHERE id=?", [
      req.params.id,
    ]);

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};
