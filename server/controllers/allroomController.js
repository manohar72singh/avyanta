import pool from "../config/db.js";

// convert boolean/strings → 0/1
const toBoolInt = (val) =>
  val === true || val === "true" || val === 1 || val === "1" ? 1 : 0;

/* ================= SAFE FEATURES PARSER ================= */
const parseFeatures = (value) => {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Agar valid JSON nahi hai to comma separated string samjho
    if (typeof value === "string") {
      return value.split(",").map(f => f.trim());
    }
    return [];
  }
};

/* ================= GET ALL ROOMS ================= */
export const getRooms = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM hotel_rooms ORDER BY id DESC"
    );

    const formatted = rows.map(r => ({
      ...r,
      features: parseFeatures(r.features)
    }));

    res.json(formatted);
  } catch (err) {
    console.error("GET ROOMS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET ROOMS BY HOTEL ID ================= */
export const getRoomsByHotelId = async (req, res) => {
  try {
    const { hotel_id } = req.params;

    const [rows] = await pool.query(
      "SELECT * FROM hotel_rooms WHERE hotel_id=? ORDER BY id DESC",
      [hotel_id]
    );

    const formatted = rows.map(r => ({
      ...r,
      features: parseFeatures(r.features)
    }));

    res.json(formatted);
  } catch (err) {
    console.error("GET ROOMS BY HOTEL ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET SINGLE ROOM ================= */
export const getRoomById = async (req, res) => {
  try {
    console.log("DB NAME CHECK");
    const [[dbCheck]] = await pool.query("SELECT DATABASE() as db");
    console.log("Connected DB:", dbCheck.db);

    const { id } = req.params;
    console.log("Requested ID:", id);

    const [[room]] = await pool.query(
      "SELECT * FROM hotel_rooms WHERE id=?",
      [id]
    );

    console.log("Room Result:", room);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.json(room);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/* ================= CREATE ROOM ================= */
export const createRoom = async (req, res) => {
  try {
    const {
      hotel_id,
      name,
      description,
      price_per_night,
      size_sqm,
      bed_type,
      max_guests,
      has_wifi,
      has_ac,
      has_breakfast,
      features
    } = req.body;

    const image_url = req.file
      ? `/uploads/${req.file.filename}`
      : null;

    const safeFeatures = (() => {
      try {
        return JSON.stringify(JSON.parse(features || "[]"));
      } catch {
        return JSON.stringify(
          typeof features === "string"
            ? features.split(",").map(f => f.trim())
            : []
        );
      }
    })();

    const [result] = await pool.query(
      `INSERT INTO hotel_rooms
      (hotel_id,name,description,price_per_night,size_sqm,bed_type,max_guests,has_wifi,has_ac,has_breakfast,image_url,features)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        hotel_id,
        name,
        description,
        price_per_night,
        size_sqm,
        bed_type,
        max_guests,
        toBoolInt(has_wifi),
        toBoolInt(has_ac),
        toBoolInt(has_breakfast),
        image_url,
        safeFeatures
      ]
    );

    res.json({
      message: "Room created successfully",
      id: result.insertId
    });

  } catch (err) {
    console.error("CREATE ROOM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= UPDATE ROOM ================= */
export const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      price_per_night,
      size_sqm,
      bed_type,
      max_guests,
      has_wifi,
      has_ac,
      has_breakfast,
      features
    } = req.body;

    const image_url = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.image_url;

    const safeFeatures = (() => {
      try {
        return JSON.stringify(JSON.parse(features || "[]"));
      } catch {
        return JSON.stringify(
          typeof features === "string"
            ? features.split(",").map(f => f.trim())
            : []
        );
      }
    })();

    await pool.query(
      `UPDATE hotel_rooms SET
        name=?, description=?, price_per_night=?, size_sqm=?, bed_type=?,
        max_guests=?, has_wifi=?, has_ac=?, has_breakfast=?, image_url=?, features=? 
       WHERE id=?`,
      [
        name,
        description,
        price_per_night,
        size_sqm,
        bed_type,
        max_guests,
        toBoolInt(has_wifi),
        toBoolInt(has_ac),
        toBoolInt(has_breakfast),
        image_url,
        safeFeatures,
        id
      ]
    );

    res.json({ message: "Room updated successfully" });

  } catch (err) {
    console.error("UPDATE ROOM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= DELETE ROOM ================= */
export const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM hotel_rooms WHERE id=?",
      [id]
    );

    res.json({ message: "Room deleted successfully" });

  } catch (err) {
    console.error("DELETE ROOM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
