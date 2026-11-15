# Spec: Tic-Tac-Toe

- **Page:** `tictactoe.html`
- **Behavior:** `tictactoe.js`
- **Eyebrow label:** `GNOC SUITE / 09`
- **Title:** `GNOC Suite — Tic-Tac-Toe`
- **Board:** 3 × 3 grid of `<button class="ttt-cell">` elements inside `#board`.

## 1. Purpose

A two-player tic-tac-toe game. Both players share one device and take turns.

## 2. Layout

- Status line (`#status`, `aria-live="polite"`) showing whose turn it is or the result.
- 3 × 3 board, square, up to 360 px wide.
- Score panel below the board:
  - `X: <n>` (`#xWins`), `Draws: <n>` (`#draws`), `O: <n>` (`#oWins`)
  - **Mode** toggle (`#modeBtn`), `aria-pressed` reflects vs Computer mode.
    Label: `Mode: 2 Players` or `Mode: vs Computer`
  - **New round** button (`#restartBtn`)
  - **Reset scores** button (`#resetBtn`)
- Header description: "Play against a friend on the same device, or switch to vs Computer
  and play X against the computer. Get three in a row to win."
- Navigation link `Home` to `index.html`.

## 3. Functional requirements

### 3.1 Start and state

- The game starts automatically on page load in **2 Players** mode with an empty board and `X` to move.
- `X` always moves first. Turns alternate `X` → `O` → `X`.
- Scores start at zero.

### 3.1a Modes

- **2 Players:** both marks are placed by people on the same device.
- **vs Computer:** the human plays `X` and the computer plays `O`.
  - After the human's move, the computer moves after about 400 ms.
  - The computer picks its move with minimax, so it never loses. The best it
    can do is draw.
  - Clicks on the board are ignored while it is the computer's turn.
  - The status reads `Your turn (X)` or `Computer's turn (O)`. A win reads
    `You win!` or `Computer wins!`.
- Toggling the mode starts a new round and keeps the scores.

### 3.2 Playing a move

- Clicking an empty square places the current player's mark and passes the turn.
- Clicking an occupied square, or any square after the round ends, does nothing.
- Eight winning lines are checked after every move: three rows, three columns, two diagonals.

### 3.3 End of round

- When a player completes a line, the status shows `<X|O> wins!` (or `You win!` / `Computer wins!` in vs Computer mode), the three winning squares are highlighted, and that player's score increases by 1.
- When all nine squares are filled with no winning line, the status shows `It's a draw.` and the draw count increases by 1.
- No moves are accepted after the round ends.

### 3.4 Controls

| Input | Action |
| --- | --- |
| Click or tap a square | Place the current player's mark |
| **Mode** button | Switch between 2 Players and vs Computer. Starts a new round and keeps scores. |
| **New round** button | Clear the board and start a new round. Scores are kept. |
| **Reset scores** button | Clear the board and set all scores to zero |

- Blocking dialogs are not used. Results appear in the status line.

## 4. Acceptance criteria

- On load, the board is empty and the status reads `X's turn`.
- Marks alternate between `X` and `O`, starting with `X`.
- Filling a row, column, or diagonal with one mark ends the round with `<mark> wins!` and highlights those three squares.
- In vs Computer mode, the computer moves after the human and never leaves a winning move unplayed. Its moves are never on an occupied square.
- A full board with no winner shows `It's a draw.` and increments the draw count.
- Clicking a filled square does not change the board or the turn.
- After a round ends, clicking empty squares does nothing.
- **New round** clears the board and keeps the scores.
- **Reset scores** clears the board and sets X, O, and draws to zero.

## 5. Notes and known limitations

- The computer always plays `O` and never plays first.
- Keyboard users can reach each square with Tab and activate it with Enter or Space, because each square is a native `<button>`.
