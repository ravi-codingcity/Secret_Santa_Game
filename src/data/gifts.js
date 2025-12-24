/**
 * Gift data for the Secret Santa game
 * Each gift has an id, name, and emoji representation
 */
export const gifts = [
  { id: 1, name: "Gift Card", emoji: "🎁" },
  { id: 2, name: "Teddy Bear", emoji: "🧸" },
  { id: 3, name: "Candy Cane", emoji: "🍬" },
  { id: 4, name: "Christmas Tree", emoji: "🎄" },
  { id: 5, name: "Snowman", emoji: "⛄" },
  { id: 6, name: "Star", emoji: "⭐" },
  { id: 7, name: "Bell", emoji: "🔔" },
  { id: 8, name: "Stocking", emoji: "🧦" },
  { id: 9, name: "Hot Cocoa", emoji: "☕" },
  { id: 10, name: "Gingerbread", emoji: "🍪" },
  { id: 11, name: "Snowflake", emoji: "❄️" },
  { id: 12, name: "Reindeer", emoji: "🦌" },
];

/**
 * Shuffle array using Fisher-Yates algorithm
 * @param {Array} array - Array to shuffle
 * @returns {Array} - Shuffled array
 */
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Get a random gift from the gifts array
 * @returns {Object} - Random gift object
 */
export const getRandomGift = () => {
  const randomIndex = Math.floor(Math.random() * gifts.length);
  return gifts[randomIndex];
};
