import { useEffect, useRef, useState } from 'react'
import io from 'socket.io-client'
import ChatBox from './components/ChatBox'
import './App.css'

function App() {
  const socketRef = useRef(null);
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [inputUsername, setInputUsername] = useState('');
  const [inputRoomCode, setInputRoomCode] = useState('');
  const [mode, setMode] = useState('join');
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io("http://localhost:3000");
      
      socketRef.current.on("connect", () => {
        console.log("✅ Connected to server:", socketRef.current.id);
        setIsConnected(true);
      });

      socketRef.current.on("disconnect", () => {
        console.log("❌ Disconnected from server");
        setIsConnected(false);
      });

      socketRef.current.on('room-joined', (data) => {
        console.log('Successfully joined room:', data);
        setUsers(data.users);
        setIsJoined(true);
      });

      socketRef.current.on('user-joined', (data) => {
        console.log(`${data.username} joined the room`);
        setUsers(data.users);
      });

      socketRef.current.on('user-left', (data) => {
        console.log(`${data.username} left the room`);
        setUsers(data.users);
      });
    }
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  const handleJoin = (e) => {
    e.preventDefault();
    
    console.log('🔵 Join button clicked, mode:', mode);
    
    if (!inputUsername.trim()) {
      alert('Please enter your username');
      return;
    }

    let finalRoomCode = inputRoomCode.trim();

    if (mode === 'create') {
      if (!finalRoomCode) {
        finalRoomCode = generateRoomCode();
        console.log('🎲 Generated room code:', finalRoomCode);
      }
    } else {
      if (!finalRoomCode) {
        alert('Please enter a room code');
        return;
      }
    }
    
    console.log('📤 Emitting join-room:', { username: inputUsername.trim(), roomCode: finalRoomCode });
    
    setUsername(inputUsername.trim());
    setRoomCode(finalRoomCode);
    
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('join-room', { 
        username: inputUsername.trim(), 
        roomCode: finalRoomCode 
      });
      console.log('✉️ join-room event emitted');
    } else {
      console.error('❌ Socket not connected!');
      alert('Not connected to server. Please refresh the page.');
    }
  };

  const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };{!isConnected && (
              <div className="connection-status">
                <span>⚠️ Connecting to server...</span>
              </div>
            )}
            

  return (
    <div className="app-container">
      {!isJoined ? (
        <div className="game-dashboard">
          <div className="join-prompt">
            <h1>🎮 Multiplayer Chat</h1>
            <p className="subtitle">Connect with players in real-time</p>
            
            <div className="mode-tabs">
              <button 
                className={`tab ${mode === 'create' ? 'active' : ''}`}
                onClick={() => setMode('create')}
                type="button"
              >
                Create Room
              </button>
              <button 
                className={`tab ${mode === 'join' ? 'active' : ''}`}
                onClick={() => setMode('join')}
                type="button"
              >
                Join Room
              </button>
            </div>

            <form onSubmit={handleJoin} className="join-form">
              <div className="input-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  value={inputUsername}
                  onChange={(e) => setInputUsername(e.target.value)}
                  placeholder="Enter your name"
                  maxLength={20}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="roomCode">
                  {mode === 'create' ? 'Room Code (Optional)' : 'Room Code'}
                </label>
                <input
                  type="text"
                  id="roomCode"
                  value={inputRoomCode}
                  onChange={(e) => setInputRoomCode(e.target.value)}
                  placeholder={mode === 'create' ? 'Leave empty to auto-generate' : 'Enter room code'}
                  maxLength={20}
                  required={mode === 'join'}
                />
                {mode === 'create' && !inputRoomCode && (
                  <small className="hint">A random room code will be generated</small>
                )}
              </div>

              <button type="submit" className="join-button" disabled={!isConnected}>
                {mode === 'create' ? '🎯 Create & Join' : '🚀 Join Room'}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="game-dashboard">
          <div className="dashboard-header">
            <h1>Welcome, {username}! 🎮</h1>
            <p className="room-code">Room: <span>{roomCode}</span></p>
          </div>
          
          <div className="dashboard-content">
            <div className="users-section">
              <h3>Players Online ({users.length})</h3>
              <ul className="users-list">
                {users.map(user => (
                  <li key={user.id} className="user-item">
                    <span className="user-avatar">👤</span>
                    <span className="user-name">
                      {user.username}
                      {user.id === socketRef.current?.id && ' (You)'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <ChatBox socket={socketRef.current} username={username} />
          </div>
        </div>
      )}
    </div>
  )
}

export default App