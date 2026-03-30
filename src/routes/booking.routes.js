import express from "express";
import bookingController from "../controllers/booking.controller.js";

const router = express.Router();

//  `/api/bookings`
router.post("/", bookingController.createBooking);

export default router;