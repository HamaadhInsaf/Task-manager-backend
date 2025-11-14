import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./db.js";
import taskRoutes from "./routes/tasks.js";
import userRoutes from "./routes/users.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json()); // Middleware to parse JSON requests

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use("/tasks", taskRoutes);
app.use("/user", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});