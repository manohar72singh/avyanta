import pool from "../config/db.js";

// Fetch all settings
export const getSettings = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM settings");
    
    // Convert array to object { setting_key: setting_value }
    const settingsObject = {};
    rows.forEach(row => {
      settingsObject[row.setting_key] = row.setting_value;
    });

    res.status(200).json(settingsObject);
  } catch (error) {
    console.error("Error fetching settings:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update settings
export const updateSettings = async (req, res) => {
  try {
    const settings = req.body;
    
    // settings is an object like { siteName: "My Site", contactEmail: "..." }
    const keys = Object.keys(settings);
    
    if (keys.length === 0) {
      return res.status(400).json({ message: "No settings provided" });
    }

    // Insert or Update each key-value pair
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      
      for (const key of keys) {
        const value = settings[key];
        await connection.query(
          "INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?",
          [key, value, value]
        );
      }
      
      await connection.commit();
      res.status(200).json({ message: "Settings updated successfully" });
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
    
  } catch (error) {
    console.error("Error updating settings:", error);
    res.status(500).json({ message: "Server error" });
  }
};
