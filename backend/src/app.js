import dotenv from "dotenv";

dotenv.config();

import express, { application } from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// ======================
// Security Middleware
// ======================
app.use(helmet());

console.log("CLIENT_URL:", process.env.CLIENT_URL);
console.log("FRONTEND_URL:", process.env.FRONTEND_URL);

// ======================
// CORS Configuration
// ======================
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL,
      process.env.FRONTEND_URL,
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
import applicationRouter from "./routers/applicationRouter.router.js";
import jobRouter from './routers/job.router.js'
app.use("/api/auth", authRoutes);
app.use("/api", applicationRouter);
app.use("/api/jobs", jobRouter);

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
