
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import { createServer } from "node:http";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL,
    "https://class-project-2h2b-i9c9491so-kavya-afb1.vercel.app"
].filter(Boolean);

// Attach Socket.IO
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Socket authentication
io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start server
async function startServer() {
    try {
        await connectDB();

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Allowed frontend origins:", allowedOrigins);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();