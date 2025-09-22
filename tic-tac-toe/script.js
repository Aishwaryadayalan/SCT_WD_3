let board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;
let mode = "pvp"; // default: Player vs Player

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

// Initialize the board
function initBoard() {
  boardElement.innerHTML = "";
  board.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.setAttribute("data-index", index);
    cell.addEventListener("click", () => handleClick(index));
    boardElement.appendChild(cell);
  });
}

// Handle game mode selection
function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
}

// Handle cell click
function handleClick(index) {
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  renderBoard();

  if (checkWinner()) {
    statusElement.textContent = `🎉 Player ${currentPlayer} Wins!`;
    gameOver = true;
    return;
  } else if (board.every(cell => cell !== null)) {
    statusElement.textContent = "🤝 It's a Draw!";
    gameOver = true;
    return;
  }

  // Switch player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusElement.textContent = `Player ${currentPlayer}'s Turn`;

  // If playing against AI
  if (mode === "ai" && currentPlayer === "O" && !gameOver) {
    setTimeout(computerMove, 500);
  }
}

// Computer makes a random move
function computerMove() {
  let emptyCells = board.map((val, idx) => val === null ? idx : null).filter(v => v !== null);
  if (emptyCells.length === 0) return;

  let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  board[move] = "O";
  renderBoard();

  if (checkWinner()) {
    statusElement.textContent = "🤖 Computer Wins!";
    gameOver = true;
    return;
  } else if (board.every(cell => cell !== null)) {
    statusElement.textContent = "🤝 It's a Draw!";
    gameOver = true;
    return;
  }

  currentPlayer = "X";
  statusElement.textContent = "Player X's Turn";
}

// Render board UI
function renderBoard() {
  document.querySelectorAll(".cell").forEach((cell, index) => {
    cell.textContent = board[index];
  });
}

// Check for winner
function checkWinner() {
  const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];

  return winningCombinations.some(combination => {
    const [a, b, c] = combination;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

// Reset game
function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  statusElement.textContent = "Player X's Turn";
  initBoard();
}

// Start game
initBoard();
