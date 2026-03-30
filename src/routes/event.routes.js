import express from "express";
import eventController from "../controllers/event.controller.js";
import attendanceController from "../controllers/attendance.controller.js";

const router = express.Router();

// `/api/events/`
router.get("/", eventController.getEvents);
router.post("/", eventController.createEvent);
router.post("/:id/attendance", attendanceController.getAttendanceInfo);

export default router;