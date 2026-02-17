import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { Server } from "socket.io";
import { initSocket } from "./socket.js";

dotenv.config();

await connectDB();

const server = http.createServer(app);

export const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

initSocket(io)

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
