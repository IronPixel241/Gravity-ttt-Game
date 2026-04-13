const SIZE = 4;
const MAX_PIECES = 4;
const GRAVITY_SWITCH_MOVES = 4;

const HUMAN_PLAYER = "X";
const BOT_PLAYER = "O";

let gameMode = null;
let botDifficulty = "HARD";

let board = [];
let currentPlayer = HUMAN_PLAYER;
let moveHistory = [];
let gravityDirections = ["DOWN", "UP", "LEFT", "RIGHT"];
const gravityArrows = { DOWN: "⬇", UP: "⬆", LEFT: "⬅", RIGHT: "➡" };
let gravityIndex = 0;
let moveCount = 0;
let gameOver = false;

let leaderboard = { X: 0, O: 0, totalGames: 0 };
let sessionLeaderboard = { X: 0, O: 0, totalGames: 0 };

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");
const gravityVal = document.getElementById("gravity-val");
const gravityArrow = document.getElementById("gravityArrow");
const xWinsText = document.getElementById("xWins");
const oWinsText = document.getElementById("oWins");
const totalGamesText = document.getElementById("totalGames");
const difficultySelect = document.getElementById("difficulty");

/* ---------- MODE ---------- */

function startGame(mode) {
  gameMode = mode;
  botDifficulty = difficultySelect.value;
  initBoard();
}

function resetGame() {
  if (gameMode) initBoard();
}

/* ---------- INIT ---------- */

function initBoard() {
  board = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  boardDiv.innerHTML = "";
  moveHistory = [];
  moveCount = 0;
  gravityIndex = 0;
  currentPlayer = HUMAN_PLAYER;
  gameOver = false;

  updateGravityUI();
  setStatus(gameMode === "BOT" ? "YOUR TURN — PLAYER X" : "PLAYER X'S TURN", "x");

  for (let i = 0; i < 16; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.onclick = () => handleMove(i);
    boardDiv.appendChild(cell);
  }

  updateMoveDots();
  renderBoard();
}

/* ---------- STATUS HELPER ---------- */

function setStatus(msg, type) {
  statusText.textContent = msg;
  statusText.className = "";
  if (type === "x") statusText.classList.add("status-x");
  else if (type === "o") statusText.classList.add("status-o");
  else if (type === "win") statusText.classList.add("status-win");
}

/* ---------- LEADERBOARD ---------- */

function loadLeaderboard() {
  try {
    const data = localStorage.getItem("gravityTTTLeaderboard");
    if (data) leaderboard = JSON.parse(data);
  } catch (e) {}
  sessionLeaderboard = { X: 0, O: 0, totalGames: 0 };
  updateLeaderboardUI();
}

function saveLeaderboard() {
  try {
    localStorage.setItem("gravityTTTLeaderboard", JSON.stringify(leaderboard));
  } catch (e) {}
}

function updateLeaderboardUI() {
  xWinsText.textContent = sessionLeaderboard.X + (leaderboard.X ? ` (${leaderboard.X})` : "");
  oWinsText.textContent = sessionLeaderboard.O + (leaderboard.O ? ` (${leaderboard.O})` : "");
  totalGamesText.textContent = sessionLeaderboard.totalGames + (leaderboard.totalGames ? ` (${leaderboard.totalGames})` : "");
}

/* ---------- MOVE DOTS ---------- */

function updateMoveDots() {
  const cyclePos = moveCount % GRAVITY_SWITCH_MOVES;
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById("dot" + i);
    dot.className = "move-dot";
    if (i < cyclePos) {
      dot.classList.add(currentPlayer === "X" ? "filled-x" : "filled-o");
    }
  }
}

/* ---------- GAME ---------- */

function handleMove(index) {
  if (gameOver) return;
  if (gameMode === "BOT" && currentPlayer === BOT_PLAYER) return;
  makeMove(index);
}

function makeMove(index) {
  const r = Math.floor(index / 4);
  const c = index % 4;
  if (board[r][c]) return;

  board[r][c] = currentPlayer;
  moveHistory.push({ r, c, player: currentPlayer });
  moveCount++;

  const moves = moveHistory.filter(m => m.player === currentPlayer);
  if (moves.length > MAX_PIECES) {
    const old = moves[0];
    board[old.r][old.c] = null;
    moveHistory.splice(moveHistory.indexOf(old), 1);
  }

  if (moveCount % GRAVITY_SWITCH_MOVES === 0) {
    switchGravity();
    applyGravity();
  }

  updateMoveDots();
  renderBoard();

  if (checkWin(currentPlayer)) {
    endGame(currentPlayer);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (gameMode === "BOT") {
    if (currentPlayer === "X") setStatus("YOUR TURN — PLAYER X", "x");
    else setStatus("BOT THINKING...", "o");
  } else {
    setStatus(`PLAYER ${currentPlayer}'S TURN`, currentPlayer === "X" ? "x" : "o");
  }

  if (gameMode === "BOT" && currentPlayer === BOT_PLAYER) {
    setTimeout(botMove, 600);
  }
}

/* ---------- BOT ---------- */

function botMove() {
  if (gameOver) return;
  let move;
  if (botDifficulty === "EASY") move = randomMove();
  else if (botDifficulty === "MEDIUM") move = blockOnlyMove();
  else move = smartMove();
  if (move !== null) makeMove(move);
}

function randomMove() {
  const empty = [];
  for (let i = 0; i < 16; i++) {
    const r = Math.floor(i / 4), c = i % 4;
    if (!board[r][c]) empty.push(i);
  }
  return empty[Math.floor(Math.random() * empty.length)];
}

function blockOnlyMove() {
  for (let i = 0; i < 16; i++) {
    const r = Math.floor(i / 4), c = i % 4;
    if (!board[r][c]) {
      board[r][c] = HUMAN_PLAYER;
      if (checkWin(HUMAN_PLAYER)) { board[r][c] = null; return i; }
      board[r][c] = null;
    }
  }
  return randomMove();
}

function smartMove() {
  for (let i = 0; i < 16; i++) {
    const r = Math.floor(i / 4), c = i % 4;
    if (!board[r][c]) {
      board[r][c] = BOT_PLAYER;
      if (checkWin(BOT_PLAYER)) { board[r][c] = null; return i; }
      board[r][c] = null;
    }
  }
  return blockOnlyMove();
}

/* ---------- END ---------- */

function endGame(winner) {
  gameOver = true;

  leaderboard[winner]++;
  leaderboard.totalGames++;
  sessionLeaderboard[winner]++;
  sessionLeaderboard.totalGames++;

  saveLeaderboard();
  updateLeaderboardUI();

  if (gameMode === "BOT") {
    setStatus(winner === "X" ? "YOU WIN! 🎉" : "BOT WINS 🤖", "win");
  } else {
    setStatus(`PLAYER ${winner} WINS! 🎉`, "win");
  }

  setTimeout(initBoard, 1800);
}

/* ---------- GRAVITY ---------- */

function switchGravity() {
  gravityIndex = (gravityIndex + 1) % gravityDirections.length;
  updateGravityUI();
}

function updateGravityUI() {
  const dir = gravityDirections[gravityIndex];
  gravityVal.textContent = dir;
  gravityArrow.textContent = gravityArrows[dir];
  gravityArrow.style.transform = "scale(1.3)";
  setTimeout(() => { gravityArrow.style.transform = "scale(1)"; }, 300);
}

function applyGravity() {
  const d = gravityDirections[gravityIndex];
  if (d === "DOWN" || d === "UP") {
    for (let c = 0; c < 4; c++) {
      let stack = [];
      for (let r = 0; r < 4; r++) if (board[r][c]) stack.push(board[r][c]);
      for (let r = 0; r < 4; r++) {
        board[d === "DOWN" ? 3 - r : r][c] = stack.pop() || null;
      }
    }
  }
  if (d === "LEFT" || d === "RIGHT") {
    for (let r = 0; r < 4; r++) {
      let stack = board[r].filter(v => v);
      while (stack.length < 4)
        d === "LEFT" ? stack.push(null) : stack.unshift(null);
      board[r] = stack;
    }
  }
}

/* ---------- WIN ---------- */

function checkWin(p) {
  for (let i = 0; i < 4; i++) {
    if (board[i].every(v => v === p)) return true;
    if (board.map(r => r[i]).every(v => v === p)) return true;
  }
  if (board.map((r, i) => r[i]).every(v => v === p)) return true;
  if (board.map((r, i) => r[3 - i]).every(v => v === p)) return true;
  return false;
}

/* ---------- RENDER ---------- */

function renderBoard() {
  document.querySelectorAll(".cell").forEach((cell, i) => {
    const r = Math.floor(i / 4), c = i % 4;
    const val = board[r][c];
    const prev = cell.getAttribute("data-val");
    cell.setAttribute("data-val", val || "");
    if (val !== prev) {
      cell.textContent = val || "";
      cell.className = "cell" + (val ? " " + val : "");
    }
  });
}

/* ---------- START ---------- */

loadLeaderboard();

/* ---------- HELP MODAL ---------- */

function openHelp() {
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeHelp() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

function switchTab(btn, tabId) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(t => t.classList.add("hidden"));
  btn.classList.add("active");
  document.getElementById(tabId).classList.remove("hidden");
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeHelp();
});
