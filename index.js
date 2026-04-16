const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.get("/", (req, res) => {
  res.send("Socket server running 🚀");
});
const server = http.createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// When user connects
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Listen for message
  socket.on('send_message', (data) => {
    console.log(data);

    // Send message to ALL users
    io.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5001;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on", PORT);
});