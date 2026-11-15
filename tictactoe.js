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

  const cells = [];
  let board = Array(9).fill(null);
  let current = "X";
  let over = false;
  const score = { X: 0, O: 0, draws: 0 };

  function findWinLine() {
    return WIN_LINES.find(([a, b, c]) =>
      board[a] && board[a] === board[b] && board[a] === board[c]
    ) || null;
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
    if (over || board[index] !== null) return;
    board[index] = current;

    const line = findWinLine();
    if (line) {
      over = true;
      score[current] += 1;
      line.forEach((i) => cells[i].classList.add("is-winning"));
      setStatus(`${current} wins!`, true);
    } else if (board.every(Boolean)) {
      over = true;
      score.draws += 1;
      setStatus("It's a draw.");
    } else {
      current = current === "X" ? "O" : "X";
      setStatus(`${current}'s turn`);
    }
    render();
  }

  function newRound() {
    board = Array(9).fill(null);
    current = "X";
    over = false;
    cells.forEach((cell) => cell.classList.remove("is-winning"));
    setStatus("X's turn");
    render();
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
    cell.addEventListener("click", () => play(i));
    boardEl.appendChild(cell);
    cells.push(cell);
  }

  restartBtn.addEventListener("click", newRound);
  resetBtn.addEventListener("click", resetScores);

  newRound();
})();
