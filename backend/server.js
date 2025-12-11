const express = require("express");
const http = require("http");
const socket = require("socket.io");
const cors = require("cors");
const connectDB = require("./config/db");

require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = socket(server, {
    cors: { origin: "*" }
});

connectDB();

app.use(express.json());
app.use(cors());
app.use("/api/auth", require("./routes/auth"));

// Make io available globally
app.set("io", io);

// Socket connection
io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

server.listen(process.env.PORT || 5000, () => {
    console.log("Server running");
});