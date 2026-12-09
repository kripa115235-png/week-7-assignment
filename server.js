import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

// Built-in middleware safely parses incoming JSON request bodies.
app.use(express.json({ limit: "10kb" }));
app.use(cors());

// A small health route helps confirm that the API server is running.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Week 7 To-Do REST API is running.",
    endpoints: "/api/tasks"
  });
});

// All task-related REST endpoints are grouped under this route.
app.use("/api/tasks", taskRoutes);

// Unknown routes and unexpected errors are handled centrally.
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB before accepting API requests.
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
      console.log("MongoDB connection is ready.");
    });
  })
  .catch((error) => {
    console.error("Unable to start the server:", error.message);
    process.exit(1);
  });