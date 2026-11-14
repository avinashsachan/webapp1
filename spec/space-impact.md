# Spec: Space Impact

- **Page:** `space-impact.html`
- **Behavior:** `space-impact.js`
- **Eyebrow label:** `GNOC SUITE / 08`
- **Title:** `GNOC Suite — Space Impact`
- **Canvas:** `#spaceCanvas`, 800 × 400 px.

## 1. Purpose

A classic side-scrolling space shooter inspired by the Nokia "Space Impact" game from old mobile phones. The player controls a spaceship, shoots enemies, and avoids collisions.

## 2. Layout

- Game canvas (800 × 400) with starfield background.
- Score panel below canvas:
  - `Score: <n>` (`#score`)
  - `Lives: <n>` (`#lives`)
  - **Pause** / **Resume** button (`#pauseBtn`, `aria-pressed` reflects the state)
  - **Restart** button (`#restartBtn`)
- Header description: "Classic side-scrolling space shooter. Use arrow keys to move, Space to shoot. Destroy enemies and avoid collisions."
- Navigation link `Home` to `index.html`.

## 3. Functional requirements

### 3.1 Start and state

- The game starts automatically on page load.
- Initial state: player ship at left center, 3 lives, score 0, level 1.
- **Restart** resets all state and starts a new game at any time.

### 3.2 Player movement and shooting

- Arrow keys move the ship up, down, left, right within bounds (left half of screen).
- Space bar fires bullets (with cooldown to prevent spamming).
- Ship cannot move past left edge, right edge (middle of screen), top, or bottom.

### 3.3 Enemies

- Enemies spawn from the right edge and move leftward.
- Four enemy types:
  - **Basic**: Standard enemy, 1 health, 20 points.
  - **Fast**: Moves quickly, 1 health, 30 points.
  - **Tank**: 3 health, moves slowly, 50 points.
  - **Zigzag**: Moves in a sine wave pattern, 1 health, 20 points.
- Tank and Zigzag enemies shoot projectiles at the player.
- Enemies removed when they move off-screen left.

### 3.4 Collisions and scoring

- Player bullets hitting enemies reduce enemy health; destroyed enemies award points × current level.
- Enemy bullets hitting player reduce lives by 1 and respawn player at start position.
- Enemy ship colliding with player reduces lives by 1 and destroys enemy.
- Particle explosions on all collisions.

### 3.5 Lives and game over

- Player starts with 3 lives.
- Losing all lives triggers game over.
- Game over shows overlay with final score and level reached.
- After game over, **Space**, **Enter**, or **Restart** starts a new game.

### 3.6 Level progression

- Level increases every 30 seconds.
- Higher levels increase enemy spawn rate.
- Score multiplier increases with level.

### 3.7 Pause

- **P** key (any case) or the **Pause** button toggles pause.
- While paused, the board is dimmed with a `Paused` overlay showing current stats.
- Arrow keys and Space are ignored while paused.
- Pause has no effect after game over.

### 3.8 Controls

| Input | Action |
| --- | --- |
| Arrow keys | Move ship |
| `Space` | Shoot |
| `P` | Pause or resume |
| `Space` / `Enter` | Start a new game after game over |
| Pause button | Pause or resume |
| Restart button | Start a new game |

## 4. Acceptance criteria

- On load, the ship is visible at left center, stars scrolling in background.
- Arrow keys move ship smoothly within bounds.
- Space fires bullets with visible cooldown.
- Enemies spawn from right and move left with varied behaviors.
- Shooting enemies awards points and shows explosions.
- Colliding with enemy or enemy bullet loses a life.
- Losing all lives shows game over overlay with correct score and level.
- Pressing `P` shows paused overlay with stats, game resumes on `P` again.
- After game over, **Restart** or **Space** gives a fresh game with score 0, lives 3, level 1.
- Level increases over time, spawn rate increases.

## 5. Notes and known limitations

- Game uses `requestAnimationFrame` for smooth 60fps gameplay.
- Starfield background provides parallax effect.
- Particle system for explosions adds visual feedback.
- No mobile touch controls (keyboard only).
- Game over uses overlay, not blocking `alert()`.