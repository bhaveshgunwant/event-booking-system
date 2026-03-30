import express from "express";
import eventRoutes from "./routes/event.routes.js";

const app = express();
app.use(express.json());

app.use("/api/events", eventRoutes);


app.get("/", (req, res) => {
  res.json({ message: "API is running!" });
});


export default app;
