// controllers/dashboardController.js
import pool from "../config/db.js";

export const adminDashboardStats = async (req, res) => {
  try {
    const [[hTotal]] = await pool.execute(`SELECT COUNT(*) total FROM hotels`);
    const [[hActive]] = await pool.execute(`SELECT COUNT(*) total FROM hotels WHERE is_active=1`);
    const [[hInactive]] = await pool.execute(`SELECT COUNT(*) total FROM hotels WHERE is_active=0`);

    const [[eTotal]] = await pool.execute(`SELECT COUNT(*) total FROM enquiries`);
    const [[eNew]] = await pool.execute(`SELECT COUNT(*) total FROM enquiries WHERE status='new'`);
    const [[eRead]] = await pool.execute(`SELECT COUNT(*) total FROM enquiries WHERE status='read'`);
    const [[eResolved]] = await pool.execute(`SELECT COUNT(*) total FROM enquiries WHERE status='resolved'`);

    return res.json({
      hotels: { total: Number(hTotal.total), active: Number(hActive.total), inactive: Number(hInactive.total) },
      enquiries: { total: Number(eTotal.total), new: Number(eNew.total), read: Number(eRead.total), resolved: Number(eResolved.total) },
    });
  } catch (err) {
    console.error("DASHBOARD_STATS:", err);
    return res.status(500).json({ message: "Server error." });
  }
};
export const adminDashboardLatest = async (req, res) => {
  try {
    const [latestEnquiries] = await pool.execute(
      `SELECT id, full_name, email, phone, subject, status, created_at
       FROM enquiries ORDER BY id DESC LIMIT 10`
    );

    const [latestHotels] = await pool.execute(
      `SELECT id, name, city, is_active, price_per_night, created_at
       FROM hotels ORDER BY id DESC LIMIT 10`
    );

    return res.json({ latestEnquiries, latestHotels });
  } catch (err) {
    console.error("DASHBOARD_LATEST:", err);
    return res.status(500).json({ message: "Server error." });
  }
};
