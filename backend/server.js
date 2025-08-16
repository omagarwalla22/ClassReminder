import './loadEnv.js';
import express from "express";

import cors from "cors";

// Routes
import emailRoutes from "./routes/emailRoutes.js";
import timetableRouter from "./routes/timetable.js";

const app = express();

// Config
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";

// Middleware
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

// Health check
app.get("/", (_req, res) => {
  res.send("Class Timetable Reminder Backend is running!");
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// API routes
app.use("/api/email", emailRoutes);
app.use("/api/timetable", timetableRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error("[api] error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

console.log('SENDGRID_API_KEY from env:', process.env.SENDGRID_API_KEY ? 'Loaded' : 'Missing');
