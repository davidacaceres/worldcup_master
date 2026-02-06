
require('dotenv').config();
const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const path = require('path'); // Importar path
const prisma = require('../prisma/client.js');
const { PORT, JWT_SECRET } = require('./config.js');
const apiRoutes = require('./routes/index.js');

const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// --- SOCKET.IO SETUP ---
const onlineUsers = new Map();

io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error("Authentication error"));
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return next(new Error("Authentication error"));
    socket.user = user;
    next();
  });
});

io.on('connection', async (socket) => {
    try {
        const user = await prisma.user.findUnique({ where: { id: socket.user.id } });
        if(user) {
            onlineUsers.set(socket.id, { 
                socketId: socket.id,
                userId: user.id, 
                name: user.name, 
                avatar: user.avatar 
            });
            io.emit('online_users_update', Array.from(onlineUsers.values()));
        }
    } catch(e) { console.error("Socket connection error", e); }

    socket.on('disconnect', () => {
        onlineUsers.delete(socket.id);
        io.emit('online_users_update', Array.from(onlineUsers.values()));
    });

    socket.on('admin_send_message', (data) => {
        if(socket.user.isAdmin) {
             if (data.targetSocketId) {
                 io.to(data.targetSocketId).emit('toast_message', { message: data.message, from: 'Admin' });
             } else {
                 io.emit('toast_message', { message: data.message, from: 'Admin' });
             }
        }
    });
});

// --- ATTACH SOCKET TO REQ ---
app.use((req, res, next) => {
    req.io = io;
    next();
});

// --- API ROUTES ---
app.use('/api', apiRoutes);

// --- SERVE STATIC FRONTEND (PRODUCTION) ---
// Sirve la carpeta 'dist' generada por Vite
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Cualquier otra ruta que no sea API, devuelve el index.html (SPA Routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// --- START SERVER ---
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
