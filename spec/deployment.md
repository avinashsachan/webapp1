# Spec: Deployment

This spec covers how the application is packaged and delivered. Targets are a
local development server, a local Nginx container, and GitHub Pages.

## 1. Container (Podman / Docker)

### 1.1 Image

- Base image: `nginx:1.27-alpine`.
- The Dockerfile copies an **explicit list** of files into `/usr/share/nginx/html/`:
  `index.html`, `cal.html`, `prompt-calculator.html`, `timestamp.html`,
  `base64.html`, `json-yaml.html`, `snake.html`, `tetris.html`, `styles.css`,
  `script.js`, `prompt-calculator.js`, `timestamp.js`, `base64.js`,
  `json-yaml.js`, `snake.js`, `tetris.js`.
- Port `80` is exposed.

> **Maintenance rule:** a new page or script must be added to this `COPY` list.
> Otherwise it is missing from the image and returns 404.

- The `spec/` directory and documentation files are not copied into the image.

### 1.2 Build and run (`build.sh`)

`build.sh` runs with `set -euo pipefail` and these variables:

| Variable | Default | Meaning |
| --- | --- | --- |
| `IMAGE_NAME` | `gnoc-suite` | Image tag |
| `CONTAINER_NAME` | `gnoc-suite` | Container name |
| `PORT` | `8080` | Host port mapped to container port 80 |
| `CONTAINER_RUNTIME` | `podman` | `podman` or `docker` |

Steps:

1. Build the image from `.`.
2. Remove any existing container named `CONTAINER_NAME` (errors ignored).
3. Start a detached container with `-p $PORT:80`.
4. Print `Calculator running at http://localhost:<PORT>`.

### 1.3 Acceptance criteria

- `bash build.sh` completes without error when the runtime is available.
- `http://localhost:8080` returns the hub page.
- Each HTML page (`index.html`, `cal.html`, `prompt-calculator.html`, `timestamp.html`,
  `base64.html`, `json-yaml.html`, `snake.html`, `tetris.html`) returns HTTP 200 from the container.
  The `spec/` directory is not served, so it is not expected to return 200.
- Running `build.sh` twice replaces the container without manual cleanup.

## 2. Local development server (`run-local.sh`)

- `./run-local.sh` serves the repository root using Python 3's standard-library HTTP server.
- The default address is `http://localhost:8080`; set `PORT` to change the port.
- The server binds to `127.0.0.1` and serves files relative to the script's directory.
- No container, package installation, or build step is required.

## 3. GitHub Pages

### 2.1 Workflow

`.github/workflows/pages.yml` deploys on every push to `main` and on manual dispatch.

Steps:

1. Check out the repository (`actions/checkout@v6`).
2. Configure Pages (`actions/configure-pages@v5`).
3. Create `site/` and copy `*.html`, `*.js`, and `styles.css` into it.
4. Upload the `site` directory as the Pages artifact.
5. Deploy (`actions/deploy-pages@v4`).

Concurrency group `github-pages` cancels in-progress runs when a new one starts.

### 3.2 Maintenance rule

- Pages copies files by pattern (`*.html`, `*.js`, `styles.css`). New HTML and JS
  files are picked up automatically. Any new stylesheet or asset folder must be
  added to the workflow.
- The Dockerfile does not use patterns, so it needs explicit updates (see 1.1).

## 4. Non-goals

- No build step, bundler, or minifier.
- No server-side rendering or runtime configuration.
- No automated tests in this repository.
