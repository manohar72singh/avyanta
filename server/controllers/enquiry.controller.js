import pool from "../config/db.js";
import { sendMail } from "../utils/mailer.js";

export const createEnquiry = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      subject,
      checkIn,
      checkOut,
      message,
    } = req.body;

    if (!fullName || !phone || !email || !subject || !message) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    const [result] = await pool.execute(
      `INSERT INTO enquiries
      (full_name, phone, email, subject, check_in, check_out, message)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fullName, phone, email, subject, checkIn || null, checkOut || null, message]
    );

    const enquiryId = result.insertId;

    // ✅ Admin mail
    const adminEmail = process.env.ADMIN_NOTIFY_EMAIL;
    if (adminEmail) {
      await sendMail({
        to: adminEmail,
        subject: `New Enquiry (#${enquiryId}) - ${subject}`,
        html: `
          <h3>New Contact Enquiry</h3>
          <p><b>ID:</b> ${enquiryId}</p>
          <p><b>Name:</b> ${fullName}</p>
          <p><b>Phone:</b> ${phone}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Subject:</b> ${subject}</p>
          <p><b>Check-in:</b> ${checkIn || "-"}</p>
          <p><b>Check-out:</b> ${checkOut || "-"}</p>
          <p><b>Message:</b><br/>${String(message).replace(/\n/g, "<br/>")}</p>
        `,
      });
    }

    // ✅ Customer confirmation mail
    await sendMail({
      to: email,
      subject: `We received your enquiry (#${enquiryId})`,
      html: `
        <p>Hi ${fullName},</p>
        <p>Thanks for reaching out to RoyalStay. We received your enquiry and will contact you shortly.</p>
        <p><b>Enquiry ID:</b> ${enquiryId}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p>— RoyalStay Team</p>
      `,
    });

    return res.status(201).json({
      message: "Enquiry submitted successfully.",
      enquiryId,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
};

// ✅ Admin: list enquiries
export const listEnquiries = async (req, res) => {
  try {
    const { status = "", q = "", page = 1, limit = 20 } = req.query;

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(100, Math.max(1, Number(limit)));
    const offset = (pageNum - 1) * limitNum;

    const where = [];
    const params = [];

    if (status) {
      where.push("status = ?");
      params.push(status);
    }
    if (q) {
      where.push("(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR subject LIKE ?)");
      params.push(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const [rows] = await pool.execute(
      `SELECT id, full_name, phone, email, subject, check_in, check_out, status, created_at
       FROM enquiries
       ${whereSql}
       ORDER BY id DESC
       LIMIT ${limitNum} OFFSET ${offset}`,
      params
    );

    const [countRows] = await pool.execute(
      `SELECT COUNT(*) as total FROM enquiries ${whereSql}`,
      params
    );

    return res.json({
      page: pageNum,
      limit: limitNum,
      total: countRows[0]?.total || 0,
      data: rows,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
};

// ✅ Admin: get single enquiry
export const getEnquiryById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(`SELECT * FROM enquiries WHERE id = ?`, [id]);
    if (!rows.length) return res.status(404).json({ message: "Not found." });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
};

// ✅ Admin: update status (new/read/resolved)
export const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["new", "read", "resolved"].includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const [result] = await pool.execute(
      `UPDATE enquiries SET status = ? WHERE id = ?`,
      [status, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ message: "Not found." });

    return res.json({ message: "Status updated." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
};
