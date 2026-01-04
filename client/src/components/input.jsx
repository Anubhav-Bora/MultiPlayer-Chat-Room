import { useState } from 'react';
import './input.css';

function GameForm({ onSubmit }) {
  const [username, setUsername] = useState('');
  const [roomCode, setRoomCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && roomCode.trim()) {
      onSubmit({ username, roomCode });
    }
  };

  return (
    <div className="game-form-container">
      <div className="game-form-wrapper">
        <div className="form-glow"></div>
        <h2 className="form-title">
          <span className="title-icon">⚔️</span>
          ENTER THE ARENA
          <span className="title-icon">⚔️</span>
        </h2>
        
        <form onSubmit={handleSubmit} className="game-form">
          <div className="input-group">
            <label htmlFor="username">Player Name</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your warrior name"
              maxLength={20}
              required
            />
            <div className="input-border"></div>
          </div>

          <div className="input-group">
            <label htmlFor="roomCode">Room Code</label>
            <input
              type="text"
              id="roomCode"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              placeholder="Enter battle code"
              maxLength={10}
              required
            />
            <div className="input-border"></div>
          </div>

          <button type="submit" className="submit-btn">
            <span className="btn-text">JOIN GAME</span>
            <div className="btn-glow"></div>
          </button>
        </form>

        <div className="form-footer">
          <p>Ready to dominate? 🎮</p>
        </div>
      </div>
    </div>
  );
}

export default GameForm;