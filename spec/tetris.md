# Spec: Tetris

- **Page:** `tetris.html`
- **Behavior:** `tetris.js`
- **Eyebrow label:** `GNOC SUITE / 06`
- **Title:** `GNOC Suite — Tetris`
- **Canvas:** `#tetrisCanvas`, 300 × 600 px, a 10 × 20 playfield of 30 px cells.
  The canvas has `role="img"` and an `aria-label` describing the grid.

## 1. Purpose

A classic falling-block puzzle game playable with the keyboard in the browser.

## 2. Layout

- Playfield canvas with the score panel below it.
- Score panel:
  - `Score: <n>` (`#score`)
  - **Pause** / **Resume** button (`#pauseBtn`, `aria-pressed` reflects the state)
  - **Restart** button (`#restartBtn`)
- Header description: "Rotate and move the falling pieces, clear lines, and score points."
- Navigation link `Home` to `index.html`.

## 3. Functional requirements

### 3.1 Pieces

- The seven standard tetrominoes (I, O, T, S, Z, J, L) are used. Each is chosen
  uniformly at random.
- A piece spawns at column 5, row 0 in a 4 × 4 matrix.
- The next piece is generated in advance. The next-piece preview is not shown on screen.

### 3.2 Movement and rotation

- **←** / **→** move the piece one column if the destination is free.
- **↑** rotates the piece 90° clockwise. If the rotated piece collides, the game
  tries wall kicks at offsets 0, +1, −1, +2, −2 columns, and uses the first free position.
  If none is free, the rotation is ignored.
- **↓** (soft drop) speeds the fall while held. The drop interval drops to about
  100 ms and returns to the normal speed of 1000 ms on key release.

### 3.3 Gravity

- Pieces fall one row every 1000 ms (approximate, based on ~16 ms per frame).
- When a piece cannot move down, it locks in place and the next piece spawns.

### 3.4 Line clearing and score

- Full rows are removed, and rows above shift down.
- Points per clear event:

| Lines cleared at once | Points |
| --- | --- |
| 1 | 100 |
| 2 | 300 |
| 3 | 500 |
| 4 | 800 |

- The score is displayed in `#score`.

### 3.5 Game over

- The game ends when a newly spawned piece collides immediately.
- The board is dimmed and a `Game Over` panel shows `Final Score: <n>`.
- The loop stops. Only **Restart** starts a new game.

### 3.6 Pause

- **P** key or the **Pause** button toggles pause.
- While paused, the board is dimmed with a `Paused` overlay. Movement and
  rotation are blocked, and gravity does not run.
- Pause has no effect after game over.

### 3.7 Controls

| Input | Action |
| --- | --- |
| `←` / `→` | Move left or right |
| `↑` | Rotate clockwise (with wall kick) |
| `↓` (hold) | Soft drop |
| `P` | Pause or resume |
| Pause button | Pause or resume |
| Restart button | Start a new game |

## 4. Acceptance criteria

- A piece spawns at the top and falls.
- Moving into a wall or a locked block is blocked.
- Rotation near a wall succeeds through a wall kick when the plain rotation fails.
- Filling one row clears it and adds 100 points.
- Clearing four rows at once adds 800 points.
- Holding **↓** makes the piece fall visibly faster. Releasing it restores normal speed.
- When the stack reaches the top, the Game Over panel appears with the correct final score.
- **Restart** clears the board, the score, and the pause state.

## 5. Notes and known limitations

- Score is awarded per clear event, not per row cell. Clearing two rows in two
  separate events gives 200 points, not 300.
- Soft-drop speed is reset to 1000 ms whenever a piece locks, so holding ↓ across
  a lock may need to be pressed again.
- Gravity uses a fixed 16 ms increment per frame, not real elapsed time. On high
  refresh-rate displays, the fall speed is faster than 1000 ms of wall-clock time.
- There is no hard-drop, hold, or next-piece preview.
