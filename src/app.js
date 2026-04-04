import express from "express";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js"
import userRoutes from "./routes/user.routes.js";
import path from "path";
import { fileURLToPath } from "url";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";

const app = express();
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const swaggerDocument = YAML.load(path.join(__dirname, "../swagger.yaml"));

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/users", userRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req, res) => {
    res.json({ message: "API is running! for reference check out (github repo)readme.md: https://github.com/bhaveshgunwant/event-booking-system" });
});


export default app;
