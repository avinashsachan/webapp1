# Spec: Snake Game

- **Page:** `snake.html`
- **Behavior:** `snake.js`
- **Eyebrow label:** `GNOC SUITE / 05`
- **Title:** `GNOC Suite — Snake Game`
- **Canvas:** `#snakeCanvas`, 400 × 400 px, drawn as a 20 × 20 grid of 20 px cells.

## 1. Purpose

A classic arcade snake game playable with the keyboard in the browser.

## 2. Layout

- Game canvas with the score panel below it.
- Score panel:
  - `Score: <n>` (`#score`)
  - **Pause** / **Resume** button (`#pauseBtn`, `aria-pressed` reflects the state)
  - **Restart** button (`#restartBtn`)
- Header description: "Use the arrow keys to move the snake and eat the food.
  Avoid hitting the walls or your own tail."
- Navigation link `Home` to `index.html`.

## 3. Functional requirements

### 3.1 Start and state

- The game starts automatically on page load.
- Initial state: a three-segment snake at row 10, columns 3–5, heading right.
  Score 0. Food placed at a random empty cell.
- **Restart** resets all state and starts a new game at any time.

### 3.2 Movement

- The snake moves one cell per tick. The tick interval starts at **220 ms** and
  decreases by **10 ms** for every 10 points (one food item), down to a minimum of **70 ms**.
- Arrow keys set the next direction. The snake cannot reverse directly into itself
  (a 180° turn is ignored).
- Direction changes apply on the next tick.

### 3.3 Food and score

- Eating food adds **10 points**, shows a short particle burst, and spawns new food
  at a random cell not occupied by the snake.
- The snake grows by one segment when it eats.

### 3.4 End of game

- The game ends when the head leaves the 20 × 20 grid (wall) or moves into a
  segment of its own body.
- On game over, the page shows an `alert` with `Game Over! Your score: <n>`.
- After game over, **Space** or **Enter** starts a new game. **Restart** also works.

### 3.5 Pause

- **P** key (any case) or the **Pause** button toggles pause.
- While paused, the board is dimmed with a `Paused` overlay and the message
  `Press P or Resume to continue`. Arrow keys are ignored.
- Pause has no effect after game over.

### 3.6 Controls

| Input | Action |
| --- | --- |
| Arrow keys | Change direction |
| `P` | Pause or resume |
| `Space` / `Enter` | Start a new game after game over |
| Pause button | Pause or resume |
| Restart button | Start a new game |

## 4. Acceptance criteria

- On load, the snake is visible and moving to the right.
- Eating one food item increases the score by 10.
- Hitting a wall ends the game and shows the alert with the correct score.
- Reversing direction directly (for example right then left) does not end the game.
- Pressing `P` shows the paused overlay, and the snake stops until `P` is pressed again.
- After game over, **Restart** or **Space** gives a fresh game with score 0.

## 5. Notes and known limitations

- Game over uses a blocking `alert()`. This is an intentional exception to the
  shared error-display rule in `spec/README.md`.
- Speed depends on the score. The score is in multiples of 10, so speed changes
  every point award.
- The pause overlay text uses Arial, not the page font.
