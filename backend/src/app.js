import dotenv from "dotenv";

dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// ======================
// Security Middleware
// ======================
app.use(helmet());

// ======================
// CORS Configuration
// ======================
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || "http://localhost:3000",
      process.env.FRONTEND_URL || "http://localhost:5000",
    ],
    credentials: true,
  })
);

// ======================
// Body Parser
// ======================
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ======================
// Health Check Route
// ======================
app.get("/", (req, res) => {
  res.status(200).json({
    status: "API Running",
    environment: process.env.NODE_ENV,
  });
});

// ======================
// Routes
// ======================
import authRoutes from "./routers/auth.routers.js";
import clientRouter from "./routers/client.router.js";
app.use("/api/auth", authRoutes);
app.use("/api", clientRouter);

// ======================
// 404 Handler
// ======================
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ======================
// Global Error Handler
// ======================
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message:
      process.env.NODE_ENV === "production" ? "Server Error" : err.message,
  });
});

export default app;
