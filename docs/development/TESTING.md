# Development and testing

## Required tools

- Node.js 22 and npm for the application.
- Python 3.10+ for the optional Playwright E2E suite.
- Chromium supplied by Playwright or an installed Chrome/Chromium executable.

## Install

```bash
npm ci
python -m pip install -r requirements-e2e.txt
python -m playwright install chromium
```

On Linux CI runners, install browser system dependencies with:

```bash
python -m playwright install --with-deps chromium
```

## Development server

```bash
npm run dev
```

The Vite dev server binds to `127.0.0.1:5174`.

## Production build and smoke checks

```bash
npm run build
```

This runs:

1. `tsc -b` for the TypeScript project references.
2. `vite build` to create `dist/`.
3. `node scripts/smoke-check.mjs` to verify required public assets, metadata, project links, accessibility hooks, the strict Vite host allowlist, absence of legacy editor and component paths, and the IELTS exclusion requirement.

To run the smoke check separately after building:

```bash
npm run check
```

## Desktop browser-interaction suite

```bash
npm run test:e2e
```

The script serves `dist/` on an ephemeral loopback port and uses a 1280 × 760 Chromium viewport. It verifies:

- Primary desktop section navigation.
- Dark/light theme switching.
- Skills tab/tabpanel relationships and arrow-key navigation.
- Project details dialog focus behaviour and Escape dismissal.
- Project screenshot/GIF gallery navigation.
- Credential filter counts and keyboard navigation.
- CV PDF availability and download-button feedback.
- Absence of portfolio editor controls and edit-mode markers.
- Zero uncaught JavaScript page errors.

Browser selection order is `CHROME_PATH`, common system Chrome/Chromium executable names/locations, then Playwright's bundled Chromium. If Chromium is not installed, run `python -m playwright install chromium`.

## Continuous integration

`.github/workflows/ci.yml` runs on pushes to `main` and `chore/**`, pull requests targeting `main`, and manual dispatch. It installs Node/Python dependencies, installs Playwright Chromium, runs the production build and smoke checks, then runs the desktop browser suite.

A successful CI run verifies the configured checks only; it does not prove the absence of all defects or replace manual review of factual portfolio content and visual presentation.
