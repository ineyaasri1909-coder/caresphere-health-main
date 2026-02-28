// src/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";                   // 1. import dotenv
import patientRoutes from "./routes/patientRoutes.js";
import connectDB from "./config/database.js"; // 2. import DB connection

dotenv.config();                              // 3. load .env variables

const app = express();

// Connect MongoDB
connectDB();                                  // 4. call DB connection

// Middleware
app.use(cors());                              // Allow frontend requests
app.use(express.json());                      // Parse JSON bodies

// Routes
app.use("/api/patients", patientRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("ChronicCare Backend is running");
});

// Use PORT from .env
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});