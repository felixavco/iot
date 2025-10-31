const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const http = require("http");

const app = express();
const PORT = process.env.PORT || 8000;

let esp32Socket = null;

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
    }
});

io.on("connection", (socket) => {
    console.log(`New client connected: ${socket.id}`);

    socket.on("register_esp32", () => {
        esp32Socket = socket;
        console.log(`ESP32 registered: ${socket.id}`);
    });

    socket.on("led_on", () => {
        console.log("LED ON command received");
        if (esp32Socket) esp32Socket.emit("led_on"); 
    });

    socket.on("led_off", () => {
        console.log("LED OFF command received");
        if (esp32Socket) esp32Socket.emit("led_off"); 
    });

    socket.on("disconnect", () => {
        console.log(`Client disconnected: ${socket.id}`);
        if (socket === esp32Socket) {
            esp32Socket = null;
            console.log("ESP32 disconnected");
        }
    });
});

// app.get("/", (req, res) => {
//     res.send("IoT LED Control Server is running.");
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});