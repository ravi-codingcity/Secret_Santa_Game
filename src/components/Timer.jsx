import { motion } from "framer-motion";
import PropTypes from "prop-types";

/**
 * Timer Component
 * Displays the game timer with seconds and milliseconds
 *
 * @param {Object} props - Component props
 * @param {number} props.time - Current time in milliseconds
 * @param {Function} props.formatTime - Function to format time display
 * @param {boolean} props.isRunning - Whether timer is currently running
 */
const Timer = ({ time, formatTime, isRunning }) => {
  return (
    <div className="timer-container">
      <span className="timer-label">⏱️</span>
      <motion.span
        className="timer"
        animate={isRunning ? { color: ["#ffd700", "#ff6b6b", "#ffd700"] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        {formatTime(time)}s
      </motion.span>
    </div>
  );
};

Timer.propTypes = {
  time: PropTypes.number.isRequired,
  formatTime: PropTypes.func.isRequired,
  isRunning: PropTypes.bool.isRequired,
};

export default Timer;
