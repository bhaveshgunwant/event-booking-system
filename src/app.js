import express from "express";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js"
import userRoutes from "./routes/user.routes.js";

const app = express();
app.use(express.json());

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
    res.json({ message: "API is running!" });
});


export default app;
