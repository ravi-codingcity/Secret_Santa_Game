import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PropTypes from "prop-types";

const LEADERBOARD_KEY = "secretSantaLeaderboard";
const MAX_ENTRIES = 5;

/**
 * Leaderboard Component
 * Displays top 5 fastest times from localStorage
 *
 * @param {Object} props - Component props
 * @param {number|null} props.newTime - New time to add (if any)
 * @param {string|null} props.newPlayerName - Player name for new score
 * @param {Function} props.formatTime - Function to format time display
 */
const Leaderboard = ({ newTime, newPlayerName, formatTime }) => {
  const [scores, setScores] = useState([]);

  // Load scores from localStorage
  useEffect(() => {
    loadScores();
  }, []);

  // Add new score when provided
  useEffect(() => {
    if (newTime !== null && newPlayerName) {
      addScore(newTime, newPlayerName);
    }
  }, [newTime, newPlayerName]);

  /**
   * Load scores from localStorage
   */
  const loadScores = () => {
    try {
      const saved = localStorage.getItem(LEADERBOARD_KEY);
      if (saved) {
        setScores(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading leaderboard:", error);
      setScores([]);
    }
  };

  /**
   * Add a new score to the leaderboard
   * @param {number} time - Time in milliseconds
   * @param {string} playerName - Player's name
   */
  const addScore = (time, playerName) => {
    const newScore = {
      id: Date.now(),
      name: playerName,
      time,
      date: new Date().toLocaleDateString(),
    };

    const updatedScores = [...scores, newScore]
      .sort((a, b) => a.time - b.time)
      .slice(0, MAX_ENTRIES);

    setScores(updatedScores);
    
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updatedScores));
    } catch (error) {
      console.error("Error saving leaderboard:", error);
    }
  };

  /**
   * Clear all scores from leaderboard
   */
  const clearScores = () => {
    setScores([]);
    localStorage.removeItem(LEADERBOARD_KEY);
  };

  /**
   * Get rank medal emoji
   * @param {number} index - Rank index (0-based)
   * @returns {string} Medal emoji
   */
  const getRankClass = (index) => {
    switch (index) {
      case 0:
        return "gold";
      case 1:
        return "silver";
      case 2:
        return "bronze";
      default:
        return "";
    }
  };

  /**
   * Get rank display
   * @param {number} index - Rank index (0-based)
   * @returns {string} Rank display
   */
  const getRankDisplay = (index) => {
    const medals = ["🥇", "🥈", "🥉"];
    return medals[index] || `#${index + 1}`;
  };

  return (
    <motion.div
      className="leaderboard"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h3 className="leaderboard-title">
        🏆 Leaderboard
      </h3>

      {scores.length > 0 ? (
        <>
          <ul className="leaderboard-list">
            <AnimatePresence>
              {scores.map((score, index) => (
                <motion.li
                  key={score.id}
                  className="leaderboard-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className={`leaderboard-rank ${getRankClass(index)}`}>
                    {getRankDisplay(index)}
                  </span>
                  <span className="leaderboard-player" title={score.name}>
                    {score.name}
                  </span>
                  <span className="leaderboard-time">
                    {formatTime(score.time)}s
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <button className="clear-btn" onClick={clearScores}>
            Clear
          </button>
        </>
      ) : (
        <p className="no-scores">
          No scores yet!<br />Be the first! 🎁
        </p>
      )}
    </motion.div>
  );
};

Leaderboard.propTypes = {
  newTime: PropTypes.number,
  newPlayerName: PropTypes.string,
  formatTime: PropTypes.func.isRequired,
};

Leaderboard.defaultProps = {
  newTime: null,
  newPlayerName: null,
};

export default Leaderboard;
