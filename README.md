# 🎄 Secret Santa Flip Card Game

A **Christmas-themed Secret Santa flip puzzle game** built using **React JS with Vite**.  
The goal is simple — **find your assigned gift as fast as possible**, beat the timer, and top the leaderboard! 🎁⏱️

---

## ✨ Features

- 🎅 Festive Christmas-themed UI
- 🎴 Flip card puzzle gameplay
- ⏱️ Real-time timer with millisecond precision
- 🏆 Leaderboard with best completion times
- ❄️ Smooth animations & transitions
- 📱 Fully responsive layout (no scrolling on desktop)
- 🔁 Replay game without page refresh

---

## 🎮 Gameplay Flow

1. Enter your **name** to start the game
2. A grid of **face-down cards** is displayed
3. Each card hides a **gift**
4. Only **one card can be flipped at a time**
5. When a card is flipped:
   - It stays open for **1.5 seconds**
   - Automatically flips back if it’s not the target gift
6. The **timer starts on the first card flip**
7. Find the correct gift to **win the game**
8. Your time is saved to the **leaderboard**
9. The **fastest player ranks highest**

---

## 🧩 Game Rules & Logic Patterns

- Single-card flip enforcement
- Click blocking while a card is open
- Auto flip-back using timeout logic
- Random target gift assignment per game
- Local leaderboard persistence using `localStorage`
- Game reset without page reload

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---------|---------|
| React JS | Component-based UI |
| Vite | Fast development & build tool |
| JavaScript (ES6+) | Game logic |
| CSS / Tailwind CSS | Styling & layout |
| Framer Motion | Animations & transitions |
| HTML5 Audio API | Sound effects (optional) |

---

## 📦 NPM Packages Used

```bash
react
react-dom
vite
framer-motion
react-confetti
