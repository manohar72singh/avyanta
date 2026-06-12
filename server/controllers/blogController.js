import pool from "../config/db.js";

// ðŸ”¥ SLUG GENERATOR
const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
};

// ================= CREATE =================
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      category,
      date,
      read_time,
      featured,
      author,
    } = req.body;

    const image = req.file ? req.file.filename : null;
    const slug = generateSlug(title);

    const [result] = await pool.execute(
      `INSERT INTO blogs 
      (title, slug, excerpt, content, category, date, read_time, image, featured, author) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        slug,
        excerpt,
        content,
        category,
        date,
        read_time,
        image,
        featured === "true" || featured === true ? 1 : 0,
        author,
      ],
    );

    res.status(201).json({
      success: true,
      message: "Blog created",
      id: result.insertId,
    });
  } catch (err) {
    console.error("CREATE BLOG ERROR ðŸ‘‰", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET ALL =================
export const getAllBlogs = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM blogs ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("GET ALL BLOGS ERROR ðŸ‘‰", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET BY SLUG =================
export const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const [rows] = await pool.execute("SELECT * FROM blogs WHERE slug = ?", [
      slug,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("GET BLOG BY SLUG ERROR ðŸ‘‰", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET BY ID =================
export const getBlogById = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM blogs WHERE id = ?", [
      req.params.id,
    ]);
    res.json(rows[0] || null);
  } catch (err) {
    console.error("GET ONE BLOG ERROR ðŸ‘‰", err);
    res.status(500).json({ error: err.message });
  }
};

// ================= UPDATE =================
export const updateBlog = async (req, res) => {
  try {
    console.log("BODY:", req.body);   // 🔥 debug
    console.log("FILE:", req.file);   // 🔥 debug

    const {
      title,
      excerpt,
      content,
      category,
      date,
      read_time,
      featured,
      author,
    } = req.body;

    const image = req.file ? req.file.filename : null;

    // 🔥 safe slug
    const slug = title ? generateSlug(title) : "";

    let query = `
      UPDATE blogs 
      SET title=?, slug=?, excerpt=?, content=?, category=?, date=?, read_time=?, featured=?, author=? ${
        image ? ", image=?" : ""
      }
      WHERE id=?
    `;

    let values = [
      title || "",
      slug,
      excerpt || "",
      content || "",
      category || "",
      date || null,
      read_time || "",
      featured === "true" || featured === true ? 1 : 0,
      author || "",
    ];

    if (image) values.push(image);
    values.push(req.params.id);

    await pool.execute(query, values);

    res.json({ success: true, message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE BLOG ERROR 👉", err); // 🔥 asli error yaha dikhega
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE =================
export const deleteBlog = async (req, res) => {
  try {
    await pool.execute("DELETE FROM blogs WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE BLOG ERROR ðŸ‘‰", err);
    res.status(500).json({ error: err.message });
  }
};
