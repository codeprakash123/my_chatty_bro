import { Server } from 'socket.io';
import http from 'http';
import express from 'express';

const app = express();

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173', 'http://localhost:3000'],
        methods: ["GET", "POST"],
        credentials: true,
    }
});

export const getReciverSocketId = (receverId) => {
    return userSocketmap[receverId];
};

const userSocketmap = {}; //{userId,socketId}

io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId;

    if (userId && userId !== "undefined") {
        userSocketmap[userId] = socket.id;
    }

    io.emit("getOnlineUsers", Object.keys(userSocketmap));

    // Typing events
    socket.on('typing', (data) => {
        const reciverSocketId = userSocketmap[data.reciverId];
        if (reciverSocketId) {
            io.to(reciverSocketId).emit("typing", data);
        }
    });

    socket.on('stopTyping', (data) => {
        const reciverSocketId = userSocketmap[data.reciverId];
        if (reciverSocketId) {
            io.to(reciverSocketId).emit("stopTyping", data);
        }
    });

    socket.on('disconnect', () => {
        delete userSocketmap[userId];
        io.emit('getOnlineUsers', Object.keys(userSocketmap));
    });
});

export { app, io, server };