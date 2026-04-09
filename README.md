# 🎮 Gravity Tic Tac Toe (4×4)

A unique twist on the classic Tic Tac Toe game, built using **HTML, CSS, and JavaScript**, featuring **dynamic gravity mechanics**, **disappearing moves**, and a **single-player bot mode** — all running completely offline.

---

## 📌 Project Overview

Gravity Tic Tac Toe is a logic-driven board game where traditional rules are modified to introduce:
- Changing gravity directions
- Limited number of active moves
- Strategic repositioning of pieces

The project focuses more on **game logic and mechanics** rather than heavy animations, making it simple yet intellectually engaging.

---

## ✨ Key Features

### 🎯 Core Gameplay
- 4×4 Tic Tac Toe board
- Win conditions:
  - Row
  - Column
  - Diagonals

### 🧲 Gravity Mechanism
- Gravity direction switches automatically after a fixed number of moves
- Possible gravity directions:
  - ⬇ DOWN
  - ⬆ UP
  - ⬅ LEFT
  - ➡ RIGHT
- All existing pieces slide in the direction of gravity

### ⏳ Disappearing Moves
- Each player can have **only 4 active pieces**
- When a player places a 5th piece:
  - Their **oldest piece disappears**
- Prevents static gameplay and encourages strategy

### 🤖 Game Modes
- **Single Player (Player vs Bot)**
- **Two Player (Local multiplayer)**

The bot:
- Plays as Player **O**
- Makes logical and valid moves
- Fully compatible with gravity and disappearing rules

### 🏆 Leaderboard
- Displays total wins for:
  - Player X
  - Player O
- Leaderboard is session-based and **resets on page reload**
- Clean and improved UI placed beside the game board

---

## 🛠️ Tech Stack

| Technology | Usage |
|----------|------|
| HTML | Structure |
| CSS | Styling & UI |
| JavaScript | Game logic |

No backend, no frameworks, no libraries.

---

## 📁 Project Structure

```text
gravity-tic-tac-toe/
│
├── index.html
├── style.css
└── script.js
```



---

## ▶️ How to Run the Project

### Option 1: Run Locally
1. Download or clone the project
2. Open `index.html` in any modern browser

### Option 2: Use Live Server (Recommended)
1. Open project folder in VS Code
2. Right-click `index.html`
3. Select **Open with Live Server**

---

## 🎮 How to Play

1. Choose game mode:
   - Play with Bot
   - Two Player mode
2. Players take turns placing X or O
3. Gravity changes automatically after fixed moves
4. Oldest piece disappears after limit is reached
5. First player to align 4 symbols wins
6. Game restarts automatically after win

---

## 🧠 Game Strategy Element

- Gravity changes can **break or form winning lines**
- Limited pieces force players to think ahead
- Bot mode helps test strategies and logic

---

## 🚀 Future Scope

- Smarter AI using Minimax algorithm
- Adjustable board size (5×5, 6×6)
- Undo/Replay system
- Sound effects and theme customization
- Online multiplayer (future enhancement)

---

## 🎓 Academic Relevance

This project demonstrates:
- Game logic implementation
- State management
- Algorithmic thinking
- UI/UX design basics
- JavaScript DOM manipulation

Suitable for:
- Final year project
- Mini project
- Game logic demonstrations

---

## 👤 Author

**Sounak Nandi**  
Final Year Engineering Student  
Web Developer

