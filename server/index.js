import { createServer } from 'http';
import { Server } from 'socket.io';

const httpServer = createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('WebSocket Server is running!');
});

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
    }
});

const rooms = new Map(); 

io.on("connection", (socket) => {
    console.log('A user connected:', socket.id);
    
    socket.on('join-room', ({ username, roomCode }) => {
        socket.join(roomCode);
        
        socket.username = username;
        socket.roomCode = roomCode;
        
        if (!rooms.has(roomCode)) {
            rooms.set(roomCode, { users: [], messages: [] });
        }
        
        const room = rooms.get(roomCode);
        room.users.push({ id: socket.id, username });
        
        console.log(`${username} joined room ${roomCode}`);
        
        socket.emit('room-joined', {
            roomCode,
            username,
            users: room.users,
            messages: room.messages
        });
        
        const joinMessage = {
            id: Date.now() + Math.random(),
            type: 'system',
            text: `${username} joined the room`,
            timestamp: new Date().toISOString()
        };
        room.messages.push(joinMessage);
        io.to(roomCode).emit('new-message', joinMessage);
        
        socket.to(roomCode).emit('user-joined', {
            username,
            userId: socket.id,
            users: room.users
        });
    });
    
    socket.on('send-message', (message) => {
        if (socket.roomCode && rooms.has(socket.roomCode)) {
            const messageData = {
                id: Date.now() + Math.random(),
                username: socket.username,
                text: message,
                timestamp: new Date().toISOString()
            };
            
            const room = rooms.get(socket.roomCode);
            room.messages.push(messageData);
            
            io.to(socket.roomCode).emit('new-message', messageData);
            
            console.log(`Message in ${socket.roomCode} from ${socket.username}: ${message}`);
        }
    });

    socket.on('typing', (isTyping) => {
        if (socket.roomCode) {
            socket.to(socket.roomCode).emit('user-typing', {
                username: socket.username,
                isTyping: isTyping
            });
        }
    });
    
    
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        
        if (socket.roomCode && rooms.has(socket.roomCode)) {
            const room = rooms.get(socket.roomCode);
            
            room.users = room.users.filter(u => u.id !== socket.id);
            
            const leaveMessage = {
                id: Date.now() + Math.random(),
                type: 'system',
                text: `${socket.username} left the room`,
                timestamp: new Date().toISOString()
            };
            room.messages.push(leaveMessage);
            socket.to(socket.roomCode).emit('new-message', leaveMessage);
            
            socket.to(socket.roomCode).emit('user-left', {
                username: socket.username,
                userId: socket.id,
                users: room.users
            });
            
            if (room.users.length === 0) {
                rooms.delete(socket.roomCode);
                console.log(`Room ${socket.roomCode} deleted (empty)`);
            }
        }
    });
});

httpServer.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});