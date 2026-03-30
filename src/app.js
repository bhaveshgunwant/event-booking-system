import express from "express";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js"

const app = express();
app.use(express.json());

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);


app.get("/", (req, res) => {
    res.json({ message: "API is running!" });
});


export default app;
