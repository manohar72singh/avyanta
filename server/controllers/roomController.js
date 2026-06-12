import pool from "../config/db.js";

/* ================= GET ALL ROOMS ================= */
export const getRooms = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM rooms ORDER BY id DESC");

    const formatted = rows.map((r) => ({
      ...r,
      features: JSON.parse(r.features || "[]"),
    }));

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= GET SINGLE ROOM ================= */
export const getRoomById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM rooms WHERE id=?", [
      req.params.id,
    ]);

    if (!rows.length) {
      return res.status(404).json({ message: "Room not found" });
    }

    const room = rows[0];
    room.features = JSON.parse(room.features || "[]");

    res.json(room);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= CREATE ROOM ================= */
export const createRoom = async (req, res) => {
  try {
    const { name, price, size, breakfast, ac, features } = req.body;

    const breakfastInt = breakfast == 1 || breakfast === "true" ? 1 : 0;
    const acInt = ac == 1 || ac === "true" ? 1 : 0;

    let imagePath = "";
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    await pool.query(
      `INSERT INTO rooms (name, price, size, breakfast, ac, image, features)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        price,
        size,
        breakfastInt,
        acInt,
        imagePath,
        features ? JSON.stringify(JSON.parse(features)) : "[]",
      ],
    );

    res.json({ message: "Room created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= UPDATE ROOM ================= */
export const updateRoom = async (req, res) => {
  try {
    const { name, price, size, breakfast, ac, features } = req.body;

    const breakfastInt = breakfast == 1 || breakfast === "true" ? 1 : 0;
    const acInt = ac == 1 || ac === "true" ? 1 : 0;

    let imagePath = req.body.image || "";
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    await pool.query(
      `UPDATE rooms 
       SET name=?, price=?, size=?, breakfast=?, ac=?, image=?, features=? 
       WHERE id=?`,
      [
        name,
        price,
        size,
        breakfastInt,
        acInt,
        imagePath,
        features ? JSON.stringify(JSON.parse(features)) : "[]",
        req.params.id,
      ],
    );

    res.json({ message: "Room updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= DELETE ROOM ================= */
export const deleteRoom = async (req, res) => {
  try {
    await pool.query("DELETE FROM rooms WHERE id=?", [req.params.id]);
    res.json({ message: "Room deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
