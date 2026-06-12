import pool from "../config/db.js";

/* =========================================
   SMALL HELPER (BOOLEAN → INT)
========================================= */
const toBoolInt = (val) =>
  val === true || val === "true" || val === 1 || val === "1" ? 1 : 0;


/* =========================================
   GET ALL HOTELS (WITH FEATURED NAME)
========================================= */
export const getHotels = async (req, res) => {
  const [rows] = await pool.query(`
    SELECT dh.*, fh.name AS featured_name
    FROM details_hotels dh
    LEFT JOIN featured_hotels fh
      ON dh.featured_hotel_id = fh.id
    ORDER BY dh.id DESC
  `);

  res.json(rows);
};


/* =========================================
   GET SINGLE HOTEL + IMAGES
========================================= */
export const getHotelById = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Incoming featured ID:", id);

    const [[hotel]] = await pool.query(
      `SELECT dh.*, fh.name AS featured_name
       FROM details_hotels dh
       LEFT JOIN featured_hotels fh
         ON dh.featured_hotel_id = fh.id
       WHERE dh.featured_hotel_id = ?`,
      [id]
    );

    console.log("Query Result:", hotel);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const [images] = await pool.query(
      "SELECT * FROM details_hotel_images WHERE hotel_id=?",
      [hotel.id]
    );

    res.json({ hotel, images });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



/* =========================================
   CREATE HOTEL
========================================= */
export const createHotel = async (req, res) => {
  try {
    const {
      featured_hotel_id,
      name,
      description,
      city,
      address,
      price_per_night,
      rating,
      max_guests,
      bed_type,
      check_in,
      check_out,
      has_wifi,
      has_parking,
      has_breakfast,
    } = req.body;

    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await pool.query(
      `INSERT INTO details_hotels
      (featured_hotel_id,name,description,city,address,price_per_night,rating,max_guests,bed_type,check_in,check_out,has_wifi,has_parking,has_breakfast,image_url)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        featured_hotel_id,
        name,
        description,
        city,
        address,
        price_per_night,
        rating,
        max_guests,
        bed_type,
        check_in,
        check_out,
        toBoolInt(has_wifi),
        toBoolInt(has_parking),
        toBoolInt(has_breakfast),
        image_url,
      ]
    );

    res.json({
      message: "Hotel created successfully",
      id: result.insertId,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/* =========================================
   UPDATE HOTEL
========================================= */
export const updateHotel = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      featured_hotel_id,
      name,
      description,
      city,
      address,
      price_per_night,
      rating,
      max_guests,
      bed_type,
      check_in,
      check_out,
      has_wifi,
      has_parking,
      has_breakfast,
    } = req.body;

    const image_url = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.image_url;

    await pool.query(
      `UPDATE details_hotels SET
        featured_hotel_id=?,
        name=?,
        description=?,
        city=?,
        address=?,
        price_per_night=?,
        rating=?,
        max_guests=?,
        bed_type=?,
        check_in=?,
        check_out=?,
        has_wifi=?,
        has_parking=?,
        has_breakfast=?,
        image_url=?
       WHERE id=?`,
      [
        featured_hotel_id,
        name,
        description,
        city,
        address,
        price_per_night,
        rating,
        max_guests,
        bed_type,
        check_in,
        check_out,
        toBoolInt(has_wifi),
        toBoolInt(has_parking),
        toBoolInt(has_breakfast),
        image_url,
        id,
      ]
    );

    res.json({ message: "Hotel updated successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/* =========================================
   DELETE HOTEL
========================================= */
export const deleteHotel = async (req, res) => {
  await pool.query("DELETE FROM details_hotels WHERE id=?", [req.params.id]);
  res.json({ message: "Hotel deleted successfully" });
};


/* =========================================
   ADD GALLERY IMAGES
========================================= */
export const uploadImages = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Hotel id missing" });
    }

    const hotelId = parseInt(id, 10);

    if (isNaN(hotelId)) {
      return res.status(400).json({ message: "Invalid hotel id" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No images uploaded" });
    }

    const images = req.files.map((file) => [
      hotelId,
      `/uploads/${file.filename}`,
    ]);

    await pool.query(
      "INSERT INTO details_hotel_images (hotel_id, image_url) VALUES ?",
      [images]
    );

    res.json({
      message: "Images uploaded successfully",
      total: images.length,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
