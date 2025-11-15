import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session"; // <-- add this
import connectDB from "./config/db.js";
import sparePartRoutes from "./routes/sparePartRoutes.js";
import stockInRoutes from "./routes/stockInRoutes.js";
import stockOutRoutes from "./routes/stockOutRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// ⚡ Add session middleware BEFORE your routes
app.use(session({
  secret: process.env.SESSION_SECRET || "smartparksecret",
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // ⚠️ set true if using HTTPS
}));

// CORS (allow frontend to access backend with credentials)
app.use(cors({
  origin: "http://localhost:5173", // your Vite frontend
  credentials: true
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/spareparts", sparePartRoutes);
app.use("/api/stockin", stockInRoutes);
app.use("/api/stockout", stockOutRoutes);
app.use("/api/reports", reportRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
