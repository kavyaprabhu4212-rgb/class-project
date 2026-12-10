
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";

const app = express();

// Allowed frontend URLs
const allowedOrigins = [
    "http://localhost:5173",
    "https://class-project-2m11olr8e-kavya-afb1.vercel.app",
    process.env.CLIENT_URL
].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: function (origin, callback) {

        // Allow requests without an origin
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.log("Blocked CORS origin:", origin);

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Read JSON data
app.use(express.json());

// Read URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// AI routes
app.use("/api/ai", aiRouter);

// Student routes
app.use("/api/students", studentRouter);

// Simple API route
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api routes"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

// Global error handler
app.use(errorHandler);

export default app;