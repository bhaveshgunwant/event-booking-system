import pool from "../db/db.js";
import { v4 as uuidv4 } from "uuid";

const createBooking = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const { user_id, event_id } = req.body;

        if (!user_id || !event_id) {
            return res.status(400).json({
                message: "user_id and event_id are required"
            });
        }
        await connection.beginTransaction();

        const [events] = await connection.query(
            "SELECT * FROM events WHERE id = ? FOR UPDATE",
            [event_id]
        );

        if (events.length === 0) {
            await connection.rollback();
            return res.status(404).json({ message: "Event not found" });
        }


        const event = events[0];

        if (event.remaining_tickets <= 0) {
            await connection.rollback();
            return res.status(400).json({
                message: "No tickets available"
            });
        }
        const bookingCode = uuidv4();

        const [result] = await connection.query(
            `INSERT INTO bookings (user_id, event_id, booking_code)
            VALUES (?, ?, ?)`,
            [user_id, event_id, bookingCode]
        );

        await connection.query(
            `UPDATE events 
            SET remaining_tickets = remaining_tickets - 1 
            WHERE id = ?`,
            [event_id]
        );

        await connection.commit();

        res.status(201).json({
            message: "Booking successful",
            bookingId: result.insertId,
            bookingCode
        });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: "Server error" });
    } finally {
        connection.release();
    }
};

export default { createBooking };