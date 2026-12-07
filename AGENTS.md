# GNOC Suite — Agent Guide

GNOC Suite is a static browser app: a tools hub, a calculator, a prompt-based
arithmetic calculator, a Unix time converter, a Base64 converter, a JSON ↔ YAML
converter, a multi-currency converter (INR, USD, EUR, GBP, JPY), and four games
(Snake, Tetris, Space Impact, and Tic-Tac-Toe). It is plain HTML, CSS, and browser
JavaScript. It is served by Nginx in a container, and by GitHub Pages on pushes to
`main`.

## Hard constraints

- No build step, bundler, package manager, or runtime dependency. Do not add `package.json`, npm packages, or CDN scripts.
- No backend, database, authentication, or network calls at runtime.
- Keep each page self-contained: its own `.html` plus one `.js` file, sharing `styles.css`.
- The app has no test suite. Verify changes as described under [Verification](#verification).

## File map

| File | Purpose |
| --- | --- |
| `index.html` | Developer Tools Hub: cards for every tool and game |
| `cal.html`, `script.js` | Calculator |
| `prompt-calculator.html`, `prompt-calculator.js` | Prompt-based arithmetic calculator |
| `timestamp.html`, `timestamp.js` | Unix Time converter |
| `base64.html`, `base64.js` | Base64 encoder/decoder |
| `json-yaml.html`, `json-yaml.js` | JSON ↔ YAML converter (includes a small YAML subset parser) |
| `snake.html`, `snake.js` | Snake game (canvas) |
| `tictactoe.html`, `tictactoe.js` | Tic-Tac-Toe game (two players, DOM grid) |
| `tetris.html`, `tetris.js` | Tetris game (canvas) |
| `styles.css` | Shared styling for all pages |
| `Dockerfile` | `nginx:1.27-alpine` image with an explicit list of served files |
| `build.sh` | Builds the image and runs the container |
| `run-local.sh` | Serves the app locally with Python's standard-library HTTP server |
| `.github/workflows/pages.yml` | Deploys `*.html`, `*.js`, and `styles.css` to GitHub Pages |
| `spec/` | Product and page specifications. Not served or copied into the image |

## Specifications

Specs live in [`spec/`](spec/). Start with the [spec index](spec/README.md).
Each page has a spec: [hub](spec/hub.md), [calculator](spec/calculator.md),
[Prompt Calculator](spec/prompt-calculator.md), [Unix time](spec/unix-time.md),
[Base64](spec/base64.md), [JSON/YAML](spec/json-yaml.md), [Snake](spec/snake.md),
[Tetris](spec/tetris.md), [Tic-Tac-Toe](spec/tictactoe.md), and [deployment](spec/deployment.md). The [product overview](spec/spec.md) covers the whole app.

When behavior changes, update the matching spec in the same change.

## Common tasks

### Add a new page

1. Create `<name>.html` and `<name>.js`. Copy the `<head>` from an existing page: UTF-8, viewport, `theme-color` `#10131a`, title `GNOC Suite — <Name>`, and `styles.css`.
2. Add a `Home` link in the `.tool-nav` element that points to `index.html`.
3. Add the two files to the `COPY` line in `Dockerfile`. Without this the page returns 404 in the container.
4. Add a card to `index.html` in the Tools or Games group, and update that group's count label.
5. Add `spec/<name>.md`, and add it to the index table in `spec/README.md` and to the spec list above.
6. Add the page to the File map in this file and to the Features list if it is user-facing.

### Change a tool's behavior

- Edit the page's `.js` file. Keep the existing result-panel pattern: `showResult(value, detail, isError)` with `aria-live="polite"`.
- Show errors in the result panel with the `has-error` class. Do not use `alert()`. The Snake game-over alert is the only exception.
- Update the page's spec, especially the acceptance criteria.

### Change styling

- Put shared styles in `styles.css`. Do not add inline styles or per-page stylesheets unless there is a clear reason.
- The theme is dark. Keep text contrast readable and keep the layout usable at phone width.

## Verification

Run these before finishing a change:

```bash
# 1. Syntax-check every JavaScript file
for f in *.js; do node --check "$f"; done

# 2. Confirm the Dockerfile serves every page and asset
#    (lists any file that is served but not copied, and any copied file that is missing)
copied=$(grep '^COPY' Dockerfile | sed 's/^COPY //; s#/usr/share/nginx/html/##' | tr ' ' '\n' | grep -v '^$' | sort)
served=$(ls *.html *.js styles.css | sort)
comm -3 <(echo "$served") <(echo "$copied")   # expect no output

# 3. Build and run the container (default runtime is podman)
bash build.sh
curl -sf http://localhost:8080/ >/dev/null && echo "hub OK"
```

For UI or game changes, also open the page in a browser and check the behavior
against its spec. Syntax and build checks do not prove the behavior works.

`build.sh` replaces any running container named `gnoc-suite`. Use
`CONTAINER_NAME` and `PORT` to avoid that when needed.

## Run locally

Run `./run-local.sh` (requires Python 3) and open `http://localhost:8080`.
Set `PORT` to use a different port, for example `PORT=9090 ./run-local.sh`.

## Run in a container

Podman must have an active machine on macOS. Build and start the app with:

```bash
bash build.sh
```

The container is named `gnoc-suite` and is available at `http://localhost:8080`.
To change the image, container, port, or runtime:

```bash
IMAGE_NAME=my-calculator \
CONTAINER_NAME=my-calculator \
PORT=9090 \
CONTAINER_RUNTIME=podman \
bash build.sh
```

Useful commands:

```bash
podman ps
podman logs gnoc-suite
podman stop gnoc-suite
podman rm gnoc-suite
```

## Deployment

- **Container:** `bash build.sh` (see above).
- **GitHub Pages:** automatic on push to `main`, or run the workflow manually.
  Pages copies by pattern, so new `.html` and `.js` files are published without changes. Any new stylesheet or asset folder must be added to `pages.yml`.
