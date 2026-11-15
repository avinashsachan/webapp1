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
  - **New round** button (`#restartBtn`)
  - **Reset scores** button (`#resetBtn`)
- Header description: "Two players take turns on the same device. Get three in a row to win."
- Navigation link `Home` to `index.html`.

## 3. Functional requirements

### 3.1 Start and state

- The game starts automatically on page load with an empty board and `X` to move.
- `X` always moves first. Turns alternate `X` → `O` → `X`.
- Scores start at zero.

### 3.2 Playing a move

- Clicking an empty square places the current player's mark and passes the turn.
- Clicking an occupied square, or any square after the round ends, does nothing.
- Eight winning lines are checked after every move: three rows, three columns, two diagonals.

### 3.3 End of round

- When a player completes a line, the status shows `<X|O> wins!`, the three winning squares are highlighted, and that player's score increases by 1.
- When all nine squares are filled with no winning line, the status shows `It's a draw.` and the draw count increases by 1.
- No moves are accepted after the round ends.

### 3.4 Controls

| Input | Action |
| --- | --- |
| Click or tap a square | Place the current player's mark |
| **New round** button | Clear the board and start a new round. Scores are kept. |
| **Reset scores** button | Clear the board and set all scores to zero |

- Blocking dialogs are not used. Results appear in the status line.

## 4. Acceptance criteria

- On load, the board is empty and the status reads `X's turn`.
- Marks alternate between `X` and `O`, starting with `X`.
- Filling a row, column, or diagonal with one mark ends the round with `<mark> wins!` and highlights those three squares.
- A full board with no winner shows `It's a draw.` and increments the draw count.
- Clicking a filled square does not change the board or the turn.
- After a round ends, clicking empty squares does nothing.
- **New round** clears the board and keeps the scores.
- **Reset scores** clears the board and sets X, O, and draws to zero.

## 5. Notes and known limitations

- There is no computer opponent. Both players use the same device.
- Keyboard users can reach each square with Tab and activate it with Enter or Space, because each square is a native `<button>`.
