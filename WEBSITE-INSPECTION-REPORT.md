# Website Inspection Report — Aditya Ola Cybersecurity Portfolio

Generated: 2026-12-23  
Project Path: `C:\Users\adity\.gemini\antigravity\scratch\aditya-ola-portfolio`

---

## 1. Application Framework & Version
From `package.json` and Vite runtime logs:
- **React:** `^18.3.1` (`react-dom`: `^18.3.1`)
- **Vite:** `^6.0.5` (installed/running: `v6.4.6`)
- **TypeScript:** `^5.6.3`
- **3D & Animation:** `three` `^0.170.0`, `gsap` `^3.12.7`
- **Icons:** `lucide-react` `^0.469.0`
- **Routing:** Single-page application using hash anchors (`#home`, `#about`, `#skills`, `#projects`, `#labs`, `#credentials`, `#contact`) with GSAP 3D scroll & navigation transitions.

---

## 2. Development & Preview Server Status
- **Vite dev server (`npm run dev`):** Running cleanly at `http://localhost:5174/` (`http://172.30.195.212:5174/` on LAN).
- **Vite production build (`tsc -b && vite build`):** Passed cleanly (exit code `0`).
  - `dist/index.html`: `1.52 kB` (`0.72 kB` gzip)
  - `dist/assets/index-D20qJZIy.css`: `62.22 kB` (`12.40 kB` gzip)
  - `dist/assets/index-BVzUMqrb.js`: `843.06 kB` (`241.63 kB` gzip)
- **Vite preview server (`npm run preview`):** Running cleanly at `http://localhost:4174/` (`http://172.30.195.212:4174/` on LAN).
- **`vite.config.ts`:** Configured with `host: true` and `allowedHosts: true` on both `server` (`5174`) and `preview` (`4174`) so tunnel Host headers are accepted.

---

## 3. Public URL Accessibility Status

| Tunnel / URL | Target | Observed Result |
| --- | --- | --- |
| `https://eleven-queens-say-8g9x.loca.lt` (original) | `localhost:5174` | **FAIL** — HTTP `400 Bad Request` (empty body, `x-robots-tag` header) both with and without `bypass-tunnel-reminder: true` |
| `https://real-wings-attend-p2np.loca.lt` (`--local-host 127.0.0.1`) | `127.0.0.1:5174` (dev) | **PARTIAL** — `/` (`200 OK`, 1675 B), `/src/main.tsx` (`200 OK`), `/src/styles/tokens.css` (`200 OK`), **but `/@vite/client` returned HTTP `400 Bad Request`** |
| `https://hip-cars-see-83rf.loca.lt` (`--local-host 127.0.0.1`) | `127.0.0.1:4174` (preview) | **FAIL** — `/assets/index-D20qJZIy.css` (`200 OK`), **but `/` and `/assets/index-BVzUMqrb.js` returned HTTP `400 Bad Request`** |
| `https://692b26a25fd910.app.lhr.life` (`localhost.run`, canceled) | `127.0.0.1:4174` (preview) | **PARTIAL / SLOW** — `/` (`200 OK`, 1518 B, `text/html`), `/assets/index-BVzUMqrb.js` (`200 OK`, 632521 B), **but `/assets/index-D20qJZIy.css` returned HTTP `502 Bad Gateway` due to free-tier throttling** |
| `https://version-catch-reducing-moved.trycloudflare.com` (`cloudflared` QUIC, canceled) | `127.0.0.1:4174` (preview) | **FAIL** — Connected cleanly (`bom03`), **but Cloudflare DNS (`1.1.1.1` & DoH) returned `NXDOMAIN` (`Status: 3`)** |
| `https://bon-emotional-submit-bubble.trycloudflare.com` (`cloudflared` HTTP/2, canceled) | `127.0.0.1:4174` (preview) | **FAIL** — Connected cleanly (`del05`), **but Cloudflare DNS DoH returned `NXDOMAIN` (`Status: 3`)** |
| `a.pinggy.io` (SSH port 443, canceled) | `127.0.0.1:4174` (preview) | **FAIL** — Waited on interactive prompt in non-TTY shell |
| `serveo.net` (SSH, `BatchMode=yes`) | `127.0.0.1:4174` (preview) | **FAIL** — `Permission denied (publickey,keyboard-interactive)` |

**Root cause:** The React/Vite app itself is healthy and verified locally (`http://127.0.0.1:4174/` returns instant `HTTP 200` for HTML `1518 B`, JS `843060 B`, and CSS `62216 B`). All remote failures were caused by free anonymous tunnel providers returning `400`/`502`/`NXDOMAIN` or requiring interactive SSH auth.

---

## 4. HTML Response Status
- **Local (`http://localhost:5174/`):** `200 OK`, `1675` bytes, `<title>Aditya Ola — Cybersecurity &amp; Technical Portfolio</title>`.
- **Public (`https://692b26a25fd910.app.lhr.life/`):** `200 OK`, `1518` bytes (`dist/index.html`), `text/html`.

---

## 5. JavaScript Rendering Status
- Verified in a real automated Chromium browser against `http://localhost:5174/` at `1440×900`:
  - React mounts and renders cleanly into `#root`.
  - Hero text (`ADITYA OLA`), 3D Three.js WebGL globe canvas (`820×760`), floating navbar, `Customize` button, `DotMatrixThemeToggle` (`30×30` canvas), rotating LightBeam `Social links` pill, and `SUMMARY` modal all render and respond properly.
  - `DotMatrixThemeToggle` toggles cleanly between `data-theme="dark"` and `data-theme="light"`.

---

## 6. Console Errors & Warnings
- **Browser console errors:** `0` observed across `/`, `/#labs`, `/#about`, `/#projects`, and `/#contact`.
- **Note on build output:** Vite prints a non-blocking chunk size warning (`index-BVzUMqrb.js` > 500 kB due to Three.js + GSAP bundled in one chunk).

---

## 7. Failed Asset Requests
- **Local (`http://localhost:5174/`):** `0` failed requests (`50` total requests observed, all succeeded).
- **Public tunnel (`localtunnel`):** `/@vite/client` failed with `400` on dev; `/` and JS bundle failed intermittently with `400` on preview.
- **Public tunnel (`localhost.run`):** `/assets/index-D20qJZIy.css` failed with `502 Bad Gateway` during sequential asset check due to free-tier throttling.

---

## 8. Navigation & Hash-Routing Status
- Clicking `LABS` in the desktop navbar updated the URL to `http://localhost:5174/#labs`, highlighted `LABS` as active, and scrolled cleanly to `#labs` (`y: 94.26px`).
- Clicking `ABOUT` scrolled cleanly to `#about` (`y: 93.8px`).
- Minor note: Jumping directly via `page.goto('#about')` backwards while a GSAP transition was active momentarily placed `#about` off-screen (`y: -4447.66px`); clicking the navbar link works cleanly.

---

## 9. Labs Section Accessibility (`/#labs`)
- **Status:** **PASS (verified locally in browser at `1440×900`).**
- Renders both:
  - **OWASP Juice Shop Assessment Ledger** (`Authorized local Docker environment · 23 October 2026 · Local Only`) with all 4 status rows (`Observed`, `Unconfirmed`, `Unsuccessful`, `Implemented`).
  - **Practical Learning Areas** (all 10 items).
- Legible contrast and clean layout confirmed.

---

## 10. Exact Instructions for Reliable External Browser Inspection (ChatGPT)
Because free anonymous tunnels (`localtunnel` and `localhost.run` free tier) drop/throttle asset requests with `400`/`502`, an external browser **cannot reliably inspect the complete rendered page** through them.

**Recommended reliable options (zero design/code changes required):**
1. **Static Preview Deploy (Best — fast, HTTPS, no throttling, no interstitial):**
   - Upload the built `dist/` folder directly to **Cloudflare Pages** (Drag & Drop), **Netlify Drop**, or deploy the project to **Vercel** (`npx vercel --prod`).
   - Share the resulting `https://*.vercel.app` / `*.netlify.app` / `*.pages.dev` URL with ChatGPT.
2. **Cloudflare Quick Tunnel (Alternative local tunnel without `localtunnel`'s `400` / password interstitial):**
   - Install `cloudflared` (e.g. `winget install --id Cloudflare.cloudflared`), then run:
     ```powershell
     cloudflared tunnel --url http://127.0.0.1:4174
     ```
   - Share the generated `https://*.trycloudflare.com` URL while `npm run preview` is running.
3. **Screenshots (Immediate fallback):**
   - Capture screenshots of `/`, `/#about`, `/#projects`, `/#labs`, and `/#contact` locally and upload them directly to ChatGPT.
