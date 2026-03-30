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


const createEvent = async (req, res) => {
    try {
        const { title, description, date, total_capacity } = req.body;

        if (!title || !date || total_capacity == null) {
        return res.status(400).json({
            message: "Title, date and capacity are required"
        });
        }

        if (total_capacity <= 0) {
            return res.status(400).json({
                message: "Capacity must be greater than 0"
            });
        }

        if (new Date(date) < new Date()) {
            return res.status(400).json({ message: "Date must be in future" });
        }

        const [result] = await pool.query(
        `INSERT INTO events (title, description, date, total_capacity, remaining_tickets)
        VALUES (?, ?, ?, ?, ?)`,
        [title, description || null, date, total_capacity, total_capacity]
        );

        res.status(201).json({
        message: "Event created",
        eventId: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

export default {getEvents, createEvent};