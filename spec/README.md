# GNOC Suite — Specifications

This directory holds the functional and technical specifications for GNOC Suite.
It includes the product-level overview and a spec for each page of the application.

## Index

| Spec | Page / area | Source files |
| --- | --- | --- |
| [spec.md](spec.md) | Product-level overview | All application files |
| [hub.md](hub.md) | Developer Tools Hub (`index.html`) | `index.html`, `styles.css` |
| [calculator.md](calculator.md) | Calculator (`cal.html`) | `cal.html`, `script.js` |
| [prompt-calculator.md](prompt-calculator.md) | Prompt Calculator (`prompt-calculator.html`) | `prompt-calculator.html`, `prompt-calculator.js` |
| [unix-time.md](unix-time.md) | Unix Time converter (`timestamp.html`) | `timestamp.html`, `timestamp.js` |
| [base64.md](base64.md) | Base64 encoder/decoder (`base64.html`) | `base64.html`, `base64.js` |
| [currency.md](currency.md) | Currency converter (`currency.html`) | `currency.html`, `currency.js` |
| [json-yaml.md](json-yaml.md) | JSON ↔ YAML converter (`json-yaml.html`) | `json-yaml.html`, `json-yaml.js` |
| [snake.md](snake.md) | Snake game (`snake.html`) | `snake.html`, `snake.js` |
| [tetris.md](tetris.md) | Tetris game (`tetris.html`) | `tetris.html`, `tetris.js` |
| [space-impact.md](space-impact.md) | Space Impact game (`space-impact.html`) | `space-impact.html`, `space-impact.js` |
| [tictactoe.md](tictactoe.md) | Tic-Tac-Toe game (`tictactoe.html`) | `tictactoe.html`, `tictactoe.js` |
| [deployment.md](deployment.md) | Local server, container, and GitHub Pages delivery | `run-local.sh`, `Dockerfile`, `build.sh`, `.github/workflows/pages.yml` |

## Shared requirements

These apply to every page unless a page spec says otherwise.

- **Static only.** Plain HTML, CSS, and browser JavaScript. No build step, no
  package installation, no backend, no database, no authentication.
- **Offline-capable.** Normal operation requires no network connection. No external
  scripts, stylesheets, or fonts are loaded. `styles.css` names `DM Mono` in one
  place, which is not loaded, so it falls back to the system monospace font.
- **Shared visual language.** Every page uses `styles.css`, the dark theme
  (`theme-color` `#10131a`), the `.page-shell` layout, and a `Home` link in the
  `.tool-nav` element that returns to `index.html`.
- **Responsive.** Usable on desktop and phone-width screens.
- **Accessibility.** Controls have accessible names. Result areas use
  `aria-live="polite"` so screen readers announce updates.
- **Privacy.** Data entered into a tool is processed in the browser and is not sent
  to any server.
- **Metadata.** Each page sets `<html lang="en">`, UTF-8 charset, a viewport meta
  tag, and a title in the form `GNOC Suite — <Page name>`.

## Conventions

- Requirements use "must" for mandatory behavior and "should" for recommended behavior.
- Acceptance criteria are written so they can be checked manually in a browser.
- Error messages are shown in the page's result area with the `has-error` style,
  not in `alert()`. The only exception is the game-over alert in the Snake game.
