# Spec: Developer Tools Hub

- **Page:** `index.html`
- **Eyebrow label:** `GNOC SUITE / 00`
- **Title:** `GNOC Suite — Developer Utilities`
- **Heading:** `Developer Tools Hub`

## 1. Purpose

The hub is the entry point of the application. It lists every tool and game as a
clickable card so the user can open any of them in one step.

## 2. Layout

The page has two groups, in this order:

1. **Tools** (`#tools-heading`), with the label `05 utilities`:
   - `json-yaml.html` — JSON ↔ YAML (badge `GNOC / 01`)
   - `timestamp.html` — Unix Time (badge `GNOC / 02`)
   - `base64.html` — Base64 (badge `GNOC / 03`)
   - `cal.html` — Calculator (badge `GNOC / 04`)
   - `prompt-calculator.html` — Prompt Calculator (badge `GNOC / 05`)
2. **Games** (`#games-heading`), with the label `04 games`:
   - `snake.html` — Snake Game (badge `GNOC / 06`)
   - `tetris.html` — Tetris (badge `GNOC / 07`)
   - `space-impact.html` — Space Impact (badge `GNOC / 08`)
   - `tictactoe.html` — Tic-Tac-Toe (badge `GNOC / 09`)

Each card is a single `<a class="tool-card">` element containing a badge, an icon,
a title, a description, up to two tags, and a footer call-to-action with an arrow.

A footer shows "Containerized with Nginx" and "Simple by design".

## 3. Functional requirements

- The hub must list all pages above. Adding or removing a page requires
  updating this list and the group counts.
- Each card must link to its page and have an `aria-label` of the form
  `Open <Name>`.
- The group count labels (`05 utilities`, `02 games`) must match the number of
  cards in the group.
- The hub must not require JavaScript. It is pure markup and CSS.

## 4. Acceptance criteria

- Opening `/` (or `index.html`) shows the heading and both groups.
- Every card opens the correct page.
- The card count in each group heading matches the number of cards.
- No console errors on load.
