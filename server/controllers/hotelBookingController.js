import db from "../config/db.js";
import nodemailer from "nodemailer";


/* =====================================
   EMAIL TRANSPORTER CONFIG
===================================== */

const transporter = nodemailer.createTransport({

  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },

});


/* =====================================
   CREATE BOOKING + SEND EMAIL
===================================== */

export const createBooking = async (req, res) => {

  try {

    const body = req.body || {};

    // SAFE extraction
    const hotel_id    = body.hotel_id    ?? null;
    const hotel_name  = body.hotel_name  ?? null;

    const user_name   = body.user_name   ?? null;
    const user_email  = body.user_email  ?? null;
    const user_phone  = body.user_phone  ?? null;

    const check_in    = body.check_in    ?? null;
    const check_out   = body.check_out   ?? null;

    const guests      = body.guests      ?? null;
    const total_price = body.total_price ?? null;


    const sql = `
      INSERT INTO hotel_bookings
      (
        hotel_id,
        hotel_name,
        user_name,
        user_email,
        user_phone,
        check_in,
        check_out,
        guests,
        total_price
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;


    const values = [

      hotel_id,
      hotel_name,
      user_name,
      user_email,
      user_phone,
      check_in,
      check_out,
      guests,
      total_price

    ];


    console.log("FINAL VALUES:", values);


    /* SAVE TO DATABASE */
    await db.execute(sql, values);


    /* SEND EMAIL TO USER */
    if (user_email) {

      await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to: user_email,

        subject: "Hotel Booking Confirmation",

        html: `
          <div style="font-family: Arial; padding:20px">

            <h2 style="color:#111">
              Booking Confirmed ✅
            </h2>

            <p>Hello <b>${user_name || "Guest"}</b>,</p>

            <p>Your booking has been successfully confirmed.</p>

            <hr/>

            <p><b>Hotel:</b> ${hotel_name}</p>

            <p><b>Check-in:</b> ${check_in}</p>

            <p><b>Check-out:</b> ${check_out}</p>

            <p><b>Guests:</b> ${guests}</p>

            <p><b>Total Price:</b> ₹${total_price}</p>

            <hr/>

            <p>Thank you for choosing us.</p>

          </div>
        `

      });

      console.log("EMAIL SENT SUCCESSFULLY");

    }


    res.status(200).json({

      success: true,
      message: "Booking successful and email sent"

    });


  }
  catch (err) {

    console.error("BOOKING ERROR:", err);

    res.status(500).json({

      success: false,
      message: err.message

    });

  }

};



/* =====================================
   GET ALL BOOKINGS
===================================== */

export const getAllBookings = async (req, res) => {

  try {

    const [rows] = await db.execute(`
      SELECT * FROM hotel_bookings
      ORDER BY created_at DESC
    `);

    res.json(rows);

  }
  catch (err) {

    console.error(err);

    res.status(500).json(err);

  }

};
