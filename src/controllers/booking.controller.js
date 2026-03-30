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
            booking: {
                id: result.insertId,
                code: bookingCode
            }
        });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: "Server error" });
    } finally {
        connection.release();
    }
};

const getUserBookings = async (req, res) => {
    try {
        if (!id) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }
        
        const { id } = req.params;
        const [user] = await pool.query("SELECT id FROM users WHERE id = ?", [id]);
        if (user.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        

        const [bookings] = await pool.query(
            `SELECT 
                b.booking_code,
                b.booking_date,
                e.id AS event_id,
                e.title,
                e.date
            FROM bookings b
            JOIN events e ON b.event_id = e.id
            WHERE b.user_id = ?
            ORDER BY b.booking_date DESC`,
            [id]
        );

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
};

export default { createBooking, getUserBookings };