(() => {
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  const boardEl = document.getElementById("board");
  const statusEl = document.getElementById("status");
  const xWinsEl = document.getElementById("xWins");
  const oWinsEl = document.getElementById("oWins");
  const drawsEl = document.getElementById("draws");
  const restartBtn = document.getElementById("restartBtn");
  const resetBtn = document.getElementById("resetBtn");
  const modeBtn = document.getElementById("modeBtn");

  const COMPUTER_DELAY_MS = 400;

  const cells = [];
  let board = Array(9).fill(null);
  let current = "X";
  let over = false;
  let autoMode = false;
  let computerTimer = null;
  const score = { X: 0, O: 0, draws: 0 };

  function findWinLine(b = board) {
    return WIN_LINES.find(([a, c, d]) =>
      b[a] && b[a] === b[c] && b[a] === b[d]
    ) || null;
  }

  // Scores from O's point of view: positive favors the computer.
  function minimax(b, player, depth) {
    const line = findWinLine(b);
    if (line) return b[line[0]] === "O" ? 10 - depth : depth - 10;
    if (b.every(Boolean)) return 0;

    const scores = [];
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = player;
      scores.push(minimax(b, player === "O" ? "X" : "O", depth + 1));
      b[i] = null;
    }
    return player === "O" ? Math.max(...scores) : Math.min(...scores);
  }

  function bestComputerMove() {
    let bestScore = -Infinity;
    let bestIndex = -1;
    for (let i = 0; i < 9; i++) {
      if (board[i]) continue;
      board[i] = "O";
      const score = minimax(board, "X", 1);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }
    return bestIndex;
  }

  function turnText() {
    if (!autoMode) return `${current}'s turn`;
    return current === "X" ? "Your turn (X)" : "Computer's turn (O)";
  }

  function winText(mark) {
    if (!autoMode) return `${mark} wins!`;
    return mark === "X" ? "You win!" : "Computer wins!";
  }

  function scheduleComputerMove() {
    computerTimer = setTimeout(() => {
      computerTimer = null;
      play(bestComputerMove());
    }, COMPUTER_DELAY_MS);
  }

  function render() {
    board.forEach((mark, i) => {
      cells[i].textContent = mark || "";
      cells[i].disabled = over || mark !== null;
      cells[i].classList.toggle("is-x", mark === "X");
      cells[i].classList.toggle("is-o", mark === "O");
    });
    xWinsEl.textContent = score.X;
    oWinsEl.textContent = score.O;
    drawsEl.textContent = score.draws;
  }

  function setStatus(text, isWin = false) {
    statusEl.textContent = text;
    statusEl.classList.toggle("is-win", isWin);
  }

  function play(index) {
    if (over || index < 0 || board[index] !== null) return;
    board[index] = current;

    const line = findWinLine();
    if (line) {
      over = true;
      score[current] += 1;
      line.forEach((i) => cells[i].classList.add("is-winning"));
      setStatus(winText(current), true);
    } else if (board.every(Boolean)) {
      over = true;
      score.draws += 1;
      setStatus("It's a draw.");
    } else {
      current = current === "X" ? "O" : "X";
      setStatus(turnText());
      if (autoMode && current === "O") scheduleComputerMove();
    }
    render();
  }

  function newRound() {
    clearTimeout(computerTimer);
    computerTimer = null;
    board = Array(9).fill(null);
    current = "X";
    over = false;
    cells.forEach((cell) => cell.classList.remove("is-winning"));
    setStatus(turnText());
    render();
  }

  function toggleMode() {
    autoMode = !autoMode;
    modeBtn.setAttribute("aria-pressed", String(autoMode));
    modeBtn.textContent = autoMode ? "Mode: vs Computer" : "Mode: 2 Players";
    newRound();
  }

  function resetScores() {
    score.X = 0;
    score.O = 0;
    score.draws = 0;
    newRound();
  }

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "ttt-cell";
    cell.setAttribute("aria-label", `Square ${i + 1}`);
    cell.addEventListener("click", () => {
      if (autoMode && current === "O") return;
      play(i);
    });
    boardEl.appendChild(cell);
    cells.push(cell);
  }

  restartBtn.addEventListener("click", newRound);
  resetBtn.addEventListener("click", resetScores);
  modeBtn.addEventListener("click", toggleMode);

  newRound();
})();
