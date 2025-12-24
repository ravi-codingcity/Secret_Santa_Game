import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "./Card";
import { gifts, shuffleArray, getRandomGift } from "../data/gifts";
import PropTypes from "prop-types";

/**
 * GameBoard Component
 * Manages the game grid, card flipping logic, and win detection
 *
 * @param {Object} props - Component props
 * @param {Object} props.targetGift - The gift player needs to find
 * @param {Function} props.onWin - Callback when player finds target gift
 * @param {Function} props.onFirstFlip - Callback for first card flip (starts timer)
 * @param {boolean} props.gameStarted - Whether the game has started
 */
const GameBoard = ({ targetGift, onWin, onFirstFlip, gameStarted }) => {
  // Shuffle cards on mount
  const [cards, setCards] = useState(() => shuffleArray([...gifts]));
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  /**
   * Handle card click
   * @param {number} cardId - ID of the clicked card
   * @param {Object} gift - Gift object of the clicked card
   */
  const handleCardClick = useCallback(
    (cardId, gift) => {
      // Prevent clicking if locked or same card
      if (isLocked || flippedCardId === cardId) return;

      // Start timer on first flip
      if (!gameStarted) {
        onFirstFlip();
      }

      // Flip the card
      setFlippedCardId(cardId);
      setIsLocked(true);

      // Check if this is the target gift
      if (gift.id === targetGift.id) {
        // Player wins!
        setTimeout(() => {
          onWin();
        }, 500);
        return;
      }

      // Auto flip back after 1.5 seconds
      setTimeout(() => {
        setFlippedCardId(null);
        setIsLocked(false);
      }, 1500);
    },
    [isLocked, flippedCardId, gameStarted, targetGift, onFirstFlip, onWin]
  );

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  // Card animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20, rotateY: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className="game-board"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence>
        {cards.map((gift) => (
          <motion.div key={gift.id} variants={cardVariants} layout>
            <Card
              gift={gift}
              isFlipped={flippedCardId === gift.id}
              isDisabled={isLocked && flippedCardId !== gift.id}
              onClick={() => handleCardClick(gift.id, gift)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

GameBoard.propTypes = {
  targetGift: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    emoji: PropTypes.string.isRequired,
  }).isRequired,
  onWin: PropTypes.func.isRequired,
  onFirstFlip: PropTypes.func.isRequired,
  gameStarted: PropTypes.bool.isRequired,
};

export default GameBoard;
