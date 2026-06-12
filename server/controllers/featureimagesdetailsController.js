import db from "../config/db.js"; // your MySQL connection
import path from "path";

/* ===============================
   UPLOAD MULTIPLE IMAGES
================================ */
export const uploadImages = async (req, res) => {
  try {
    const { id } = req.params; // hotel id

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No images uploaded" });
    }

    const images = req.files.map((file) => [
      id,
      `/uploads/${file.filename}`,
    ]);

    await db.query(
      "INSERT INTO details_hotel_images (hotel_id, image_url) VALUES ?",
      [images]
    );

    res.json({ message: "Images uploaded successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===============================
   GET IMAGES BY HOTEL
================================ */
export const getImagesByHotel = async (req, res) => {
  try {
    const hotelId = parseInt(req.params.id);
    console.log("Requested hotelId:", hotelId); // नई लाइन
    const [rows] = await db.query(
      "SELECT * FROM details_hotel_images WHERE hotel_id = ?",
      [hotelId]
    );
    console.log(`Images for hotel_id ${hotelId}:`, rows); // नई लाइन
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/* ===============================
   DELETE SINGLE IMAGE
================================ */
export const deleteImage = async (req, res) => {
  try {
    const { imageId } = req.params;

    await db.query(
      "DELETE FROM details_hotel_images WHERE id = ?",
      [imageId]
    );

    res.json({ message: "Image deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
