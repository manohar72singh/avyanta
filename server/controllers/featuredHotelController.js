import pool from "../config/db.js";
import { upload } from "../config/upload.js";
import fs from "fs";
import path from "path";

// -----------------------------
// GET all featured hotels
// -----------------------------
export const getFeaturedHotels = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM featured_hotels ORDER BY id ASC");
    res.status(200).json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching hotels" });
  }
};

// -----------------------------
// GET single hotel by ID
// -----------------------------
export const getFeaturedHotelById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM featured_hotels WHERE id=?", [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Hotel not found" });
    res.status(200).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching hotel" });
  }
};

// -----------------------------
// CREATE hotel with image
// -----------------------------
export const createFeaturedHotel = async (req, res) => {
  const { slug, name, description, location, price_per_night } = req.body;
  const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

  try {
    const [result] = await pool.query(
      "INSERT INTO featured_hotels (slug,name,description,image,location,price_per_night) VALUES (?,?,?,?,?,?)",
      [slug, name, description, imagePath, location, price_per_night]
    );

    res.status(201).json({
      id: result.insertId,
      slug,
      name,
      description,
      image: imagePath,
      location,
      price_per_night,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error creating hotel" });
  }
};

// -----------------------------
// UPDATE hotel with optional image
// -----------------------------
export const updateFeaturedHotel = async (req, res) => {
  const { id } = req.params;
  const { slug, name, description, location, price_per_night } = req.body;
  const newImage = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const [rows] = await pool.query("SELECT image FROM featured_hotels WHERE id=?", [id]);
    if (!rows.length) return res.status(404).json({ message: "Hotel not found" });

    const oldImage = rows[0].image;

    await pool.query(
      `UPDATE featured_hotels 
       SET slug=?, name=?, description=?, image=COALESCE(?,image), location=?, price_per_night=? 
       WHERE id=?`,
      [slug, name, description, newImage, location, price_per_night, id]
    );

    // Delete old image if replaced
    if (newImage && oldImage) {
      const oldPath = path.join(process.cwd(), oldImage);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    res.status(200).json({ message: "Hotel updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating hotel" });
  }
};

// -----------------------------
// DELETE hotel + image
// -----------------------------
export const deleteFeaturedHotel = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query("SELECT image FROM featured_hotels WHERE id=?", [id]);
    if (!rows.length) return res.status(404).json({ message: "Hotel not found" });

    const image = rows[0].image;

    const [result] = await pool.query("DELETE FROM featured_hotels WHERE id=?", [id]);

    // Delete image from uploads
    if (image) {
      const imagePath = path.join(process.cwd(), image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    res.status(200).json({ message: "Hotel deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error deleting hotel" });
  }
};
