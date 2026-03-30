import pool from "../db/db.js";

const getEvents = async (req, res) => {
  try {
    const [events] = await pool.query(
      "SELECT * FROM events WHERE date > NOW() ORDER BY date ASC"
    );

    res.status(200).json({
      count: events.length,
      events
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export default {getEvents};