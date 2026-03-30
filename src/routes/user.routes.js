import express from "express";
import bookingController from "../controllers/booking.controller.js";

const router = express.Router();

// `/api/users/:id/bookings`
router.get("/:id/bookings", bookingController.getUserBookings);

export default router;