import { motion } from "framer-motion";
import PropTypes from "prop-types";

/**
 * Card Component
 * Displays a single flip card with 3D animation
 *
 * @param {Object} props - Component props
 * @param {Object} props.gift - Gift object with id, name, and emoji
 * @param {boolean} props.isFlipped - Whether the card is currently flipped
 * @param {boolean} props.isDisabled - Whether the card is clickable
 * @param {Function} props.onClick - Click handler for the card
 */
const Card = ({ gift, isFlipped, isDisabled, onClick }) => {
  return (
    <motion.div
      className="card-container"
      whileHover={!isDisabled ? { scale: 1.05 } : {}}
      whileTap={!isDisabled ? { scale: 0.95 } : {}}
    >
      <div
        className={`card ${isFlipped ? "flipped" : ""} ${isDisabled ? "disabled" : ""}`}
        onClick={!isDisabled ? onClick : undefined}
        role="button"
        tabIndex={isDisabled ? -1 : 0}
        aria-label={isFlipped ? `Gift: ${gift.name}` : "Hidden gift card"}
        onKeyDown={(e) => {
          if (!isDisabled && (e.key === "Enter" || e.key === " ")) {
            onClick();
          }
        }}
      >
        {/* Card Back - Shows when not flipped */}
        <div className="card-face card-back">
          <span className="card-back-icon">🎅</span>
          <span className="card-back-text">Secret Gift</span>
        </div>

        {/* Card Front - Shows when flipped */}
        <div className="card-face card-front">
          <motion.span
            className="card-emoji"
            initial={{ scale: 0 }}
            animate={{ scale: isFlipped ? 1 : 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            {gift.emoji}
          </motion.span>
          <span className="card-name">{gift.name}</span>
        </div>
      </div>
    </motion.div>
  );
};

Card.propTypes = {
  gift: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    emoji: PropTypes.string.isRequired,
  }).isRequired,
  isFlipped: PropTypes.bool.isRequired,
  isDisabled: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default Card;
