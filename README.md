# 💬 Multiplayer Chat Room

A real-time multiplayer chat application built with React, Node.js, and Socket.IO. This project demonstrates real-time bidirectional communication between clients and servers in a chat room environment.

![Chat Room](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-ISC-blue)

## 🎯 What I Learned & Implemented

### **1. Real-Time Communication with Socket.IO**
- Implemented bidirectional WebSocket communication between client and server
- Established persistent connections for instant message delivery
- Managed socket lifecycle (connection, disconnection, reconnection)
- Used `socket.emit()` for sending events and `socket.on()` for listening to events

### **2. Room-Based Chat System**
- Created and managed multiple chat rooms using `socket.join(roomCode)`
- Implemented room code generation algorithm for unique room identifiers
- Handled room persistence with a Map-based data structure on the server
- Managed room state including users, messages, and metadata

### **3. React State Management**
- Used React Hooks (`useState`, `useEffect`, `useRef`) for managing application state
- Implemented controlled components for form inputs
- Managed complex state including users, messages, typing indicators, and connection status
- Used `useRef` for persistent values across renders (socket connection, typing timeouts)

### **4. Real-Time Features**
- **Typing Indicators**: Shows when other users are typing with debounce logic
- **User Presence**: Real-time updates when users join or leave the room
- **Message History**: Stores and retrieves past messages for new joiners
- **System Messages**: Automated notifications for user join/leave events
- **Unread Message Counter**: Tracks unread messages when window is not focused

### **5. User Experience Enhancements**
- Auto-scroll to latest messages with smooth behavior
- Sound notifications for new messages
- Connection status indicators
- Window focus detection for unread count management
- Loading states and error handling

### **6. Client-Server Architecture**
- **Backend**: Node.js HTTP server with Socket.IO integration
- **Frontend**: React SPA built with Vite for fast development
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Event-Driven Architecture**: Decoupled communication using event emitters

### **7. Modern Development Tools**
- **Vite**: Fast build tool and development server
- **ES6 Modules**: Used modern JavaScript module syntax
- **ESLint**: Code quality and consistency enforcement
- **Hot Module Replacement**: Instant updates during development

### **8. Data Structures & Algorithms**
- Used `Map` for efficient room storage and retrieval
- Implemented Set for tracking typing users (prevents duplicates)
- Created unique message IDs using `Date.now() + Math.random()`
- Array filtering for user management (adding/removing users)

## 🚀 Features

### Core Functionality
- ✅ Create or join chat rooms with unique room codes
- ✅ Real-time message broadcasting to all room participants
- ✅ Live user list showing current participants
- ✅ Typing indicators when users are composing messages
- ✅ System notifications for user join/leave events
- ✅ Message persistence within room sessions
- ✅ Auto-generated room codes for easy room creation

### User Interface
- 🎨 Clean and modern chat interface
- 📱 Responsive design
- 🔔 Audio notifications for new messages
- 📊 Unread message counter
- 🟢 Connection status indicator
- ⌨️ Smooth scrolling to latest messages

## 🛠️ Technology Stack

### Frontend
- **React 19.2.0** - UI library for building interactive interfaces
- **Socket.IO Client 4.8.3** - Real-time communication client
- **Vite 7.2.4** - Modern build tool and dev server
- **CSS3** - Custom styling with animations

### Backend
- **Node.js** - JavaScript runtime
- **Socket.IO 4.6.1** - WebSocket library for real-time communication
- **HTTP Server** - Native Node.js HTTP server

## 📁 Project Structure

```
Multiplayer-Chat-Room/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── App.jsx           # Main app component with room logic
│   │   ├── App.css           # Global styles
│   │   ├── components/
│   │   │   ├── ChatBox.jsx   # Chat message display & input
│   │   │   ├── ChatBox.css   # Chat styling
│   │   │   ├── input.jsx     # Login form component
│   │   │   └── input.css     # Form styling
│   │   └── main.jsx          # React entry point
│   ├── index.html            # HTML template
│   ├── package.json          # Frontend dependencies
│   └── vite.config.js        # Vite configuration
│
└── server/                   # Backend Node.js server
    ├── index.js              # Socket.IO server & room logic
    └── package.json          # Backend dependencies
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Multiplayer-Chat-Room
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd ../client
npm install
```

### 4. Start the Server
```bash
cd server
npm start
# Or for development with auto-reload:
npm run dev
```
Server runs on `http://localhost:3000`

### 5. Start the Client
```bash
cd client
npm run dev
```
Client runs on `http://localhost:5173`

## 💻 Usage

1. **Open the application** in your browser at `http://localhost:5173`
2. **Enter your username**
3. **Choose an option**:
   - **Join Room**: Enter an existing room code
   - **Create Room**: Generate a new room code automatically
4. **Start chatting** with others in the same room!

## 🔑 Key Concepts Demonstrated

### Socket.IO Events

**Client → Server:**
- `join-room` - Join or create a chat room
- `send-message` - Send a chat message
- `typing` - Indicate typing status
- `disconnect` - Handle user disconnection

**Server → Client:**
- `room-joined` - Confirmation of successful room join
- `new-message` - Broadcast new messages
- `user-joined` - Notify when a user joins
- `user-left` - Notify when a user leaves
- `user-typing` - Broadcast typing status

### State Management Pattern
```javascript
// Using useRef for persistent socket connection
const socketRef = useRef(null);

// Using useState for reactive UI updates
const [messages, setMessages] = useState([]);
const [users, setUsers] = useState([]);

// Using useEffect for socket event listeners
useEffect(() => {
  socket.on('new-message', handleNewMessage);
  return () => socket.off('new-message');
}, []);
```

### Room Management System
```javascript
// Server-side room data structure
const rooms = new Map();
rooms.set(roomCode, {
  users: [],      // Array of connected users
  messages: []    // Array of chat messages
});
```

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

1. **WebSocket Technology**: Understanding persistent connections and real-time data flow
2. **Event-Driven Programming**: Designing systems around event emission and handling
3. **React Patterns**: Proper use of hooks, component lifecycle, and side effects
4. **Client-Server Communication**: Managing stateful connections and data synchronization
5. **User Experience**: Creating responsive, real-time interfaces with visual feedback
6. **Debugging Real-Time Apps**: Using browser DevTools and server logs for WebSocket debugging
7. **State Synchronization**: Keeping client and server state in sync across multiple users
8. **Modern JavaScript**: ES6+ features like modules, arrow functions, destructuring, etc.

## 🔮 Future Enhancements

- [ ] Add user authentication and authorization
- [ ] Implement private messaging between users
- [ ] Add emoji and file sharing support
- [ ] Store messages in a database for persistence
- [ ] Add user avatars and profiles
- [ ] Implement message reactions
- [ ] Add voice/video chat capabilities
- [ ] Create mobile-responsive design improvements
- [ ] Add room password protection
- [ ] Implement message encryption

## 📝 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

This project was built as a learning exercise to understand real-time web applications and modern full-stack development practices.

---

**Built with ❤️ using React and Socket.IO**
