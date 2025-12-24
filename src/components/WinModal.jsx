import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import PropTypes from "prop-types";

/**
 * WinModal Component
 * Displays win celebration with confetti animation
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether modal is visible
 * @param {Object} props.gift - The gift that was found
 * @param {number} props.time - Time taken to find the gift
 * @param {Function} props.formatTime - Function to format time display
 * @param {string} props.playerName - Player's name
 * @param {Function} props.onPlayAgain - Callback for play again button
 */
const WinModal = ({ isOpen, gift, time, formatTime, playerName, onPlayAgain }) => {
  // Trigger confetti when modal opens
  useEffect(() => {
    if (isOpen) {
      triggerConfetti();
    }
  }, [isOpen]);

  /**
   * Fire confetti celebration
   */
  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    // Christmas colors
    const colors = ["#c41e3a", "#228b22", "#ffd700", "#ffffff"];

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    // Initial burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    });

    frame();
  };

  // Modal animation variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.5,
      y: 50,
      transition: { duration: 0.2 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.target === e.currentTarget && onPlayAgain()}
        >
          <motion.div
            className="modal-content"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.h2
              className="modal-title"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
            >
              🎉 {playerName}, You Won! 🎉
            </motion.h2>

            <motion.div
              className="modal-gift"
              animate={{
                rotate: [0, 10, -10, 10, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              {gift?.emoji}
            </motion.div>

            <p className="modal-message">
              You found your Secret Santa gift!
              <br />
              <strong>{gift?.name}</strong>
            </p>

            <motion.p
              className="modal-time"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              ⏱️ Time: {formatTime(time)}s
            </motion.p>

            <motion.button
              className="play-again-btn"
              onClick={onPlayAgain}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🎄 Play Again 🎄
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

WinModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  gift: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    emoji: PropTypes.string,
  }),
  time: PropTypes.number.isRequired,
  formatTime: PropTypes.func.isRequired,
  playerName: PropTypes.string,
  onPlayAgain: PropTypes.func.isRequired,
};

WinModal.defaultProps = {
  gift: null,
  playerName: "Player",
};

export default WinModal;
