import pool from "../db/db.js";

const getAttendanceInfo = async (req, res) => {
  try {
    const { id: event_id } = req.params;
    const { booking_code } = req.body;

    if (!booking_code) {
      return res.status(400).json({
        message: "booking_code is required"
      });
    }

    const [bookings] = await pool.query(
      `SELECT * FROM bookings WHERE booking_code = ?`,
      [booking_code]
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        message: "Invalid booking code"
      });
    }

    const booking = bookings[0];

    if (booking.event_id != event_id) {
      return res.status(400).json({
        message: "Booking does not belong to this event"
      });
    }

    const tickets = 1;

    return res.status(200).json({
      message: "Booking verified",
      tickets
    });

  } catch (error) {
    console.error("Attendance Error:", error.message);

    return res.status(500).json({
      message: "Server error"
    });
  }
};

export default { getAttendanceInfo };