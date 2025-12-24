import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GameBoard from "./components/GameBoard";
import Timer from "./components/Timer";
import Leaderboard from "./components/Leaderboard";
import WinModal from "./components/WinModal";
import useTimer from "./hooks/useTimer";
import { getRandomGift } from "./data/gifts";
import "./styles/theme.css";

/**
 * Snowflake Component
 * Creates animated falling snowflakes
 */
const Snowflakes = () => {
  const snowflakes = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${5 + Math.random() * 10}s`,
      animationDelay: `${Math.random() * 5}s`,
      fontSize: `${0.5 + Math.random() * 0.8}rem`,
      opacity: 0.3 + Math.random() * 0.5,
    }));
  }, []);

  return (
    <div className="snowflakes" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            fontSize: flake.fontSize,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

/**
 * NameInput Component
 * Initial screen for entering player name
 */
const NameInput = ({ onSubmit }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <motion.div
      className="name-input-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="name-input-card"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <motion.div
          className="welcome-icon"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🎅
        </motion.div>
        <h1 className="welcome-title">Secret Santa</h1>
        <p className="welcome-subtitle">Flip Puzzle Game</p>
        
        <form onSubmit={handleSubmit} className="name-form">
          <label htmlFor="playerName">Enter your name to play:</label>
          <input
            type="text"
            id="playerName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name..."
            maxLength={20}
            autoFocus
            autoComplete="off"
          />
          <motion.button
            type="submit"
            disabled={!name.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🎄 Start Game 🎄
          </motion.button>
        </form>

        <div className="decorative-gifts">
          🎁 🎄 ⭐ 🦌 ❄️
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Main App Component
 * Handles game state, screen transitions, and orchestrates child components
 */
function App() {
  // Player and screen state
  const [playerName, setPlayerName] = useState("");
  const [showGame, setShowGame] = useState(false);

  // Game state
  const [targetGift, setTargetGift] = useState(() => getRandomGift());
  const [gameStarted, setGameStarted] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [finalTime, setFinalTime] = useState(null);
  const [gameKey, setGameKey] = useState(0);

  // Timer hook
  const { time, isRunning, startTimer, stopTimer, resetTimer, formatTime } =
    useTimer();

  /**
   * Handle name submission
   */
  const handleNameSubmit = useCallback((name) => {
    setPlayerName(name);
    setShowGame(true);
  }, []);

  /**
   * Handle first card flip - starts the timer
   */
  const handleFirstFlip = useCallback(() => {
    if (!gameStarted) {
      setGameStarted(true);
      startTimer();
    }
  }, [gameStarted, startTimer]);

  /**
   * Handle win condition
   */
  const handleWin = useCallback(() => {
    const endTime = stopTimer();
    setFinalTime(endTime);
    setHasWon(true);
  }, [stopTimer]);

  /**
   * Reset game for playing again
   */
  const handlePlayAgain = useCallback(() => {
    setTargetGift(getRandomGift());
    setGameStarted(false);
    setHasWon(false);
    setFinalTime(null);
    resetTimer();
    setGameKey((prev) => prev + 1);
  }, [resetTimer]);

  return (
    <>
      <Snowflakes />

      <AnimatePresence mode="wait">
        {!showGame ? (
          <NameInput key="name-input" onSubmit={handleNameSubmit} />
        ) : (
          <motion.div
            key="game"
            className="app-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Main Game Layout */}
            <div className="game-layout">
              {/* Left Side - Game Area */}
              <div className="game-area">
                {/* Compact Header */}
                <motion.header
                  className="game-header"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="header-top">
                    <h1 className="game-title">🎅 Secret <span>Santa</span> 🎄</h1>
                    <span className="player-name">Playing: {playerName}</span>
                  </div>
                  
                  <div className="header-info">
                    <div className="target-gift">
                      <span>Find:</span>
                      <span className="gift-emoji">{targetGift.emoji}</span>
                      <strong>{targetGift.name}</strong>
                    </div>
                    <Timer time={time} formatTime={formatTime} isRunning={isRunning} />
                  </div>
                </motion.header>

                {/* Game Board */}
                <GameBoard
                  key={gameKey}
                  targetGift={targetGift}
                  onWin={handleWin}
                  onFirstFlip={handleFirstFlip}
                  gameStarted={gameStarted}
                />
              </div>

              {/* Right Side - Leaderboard */}
              <div className="sidebar">
                <Leaderboard
                  newTime={hasWon ? finalTime : null}
                  newPlayerName={hasWon ? playerName : null}
                  formatTime={formatTime}
                />
              </div>
            </div>

            {/* Win Modal */}
            <WinModal
              isOpen={hasWon}
              gift={targetGift}
              time={finalTime || 0}
              formatTime={formatTime}
              playerName={playerName}
              onPlayAgain={handlePlayAgain}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
