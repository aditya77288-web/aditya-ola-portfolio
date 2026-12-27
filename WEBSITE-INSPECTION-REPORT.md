# Website Inspection Report — Aditya Ola Cybersecurity Portfolio

Updated: 2026-12-27  
Live Production URL: https://aditya-ola-portfolio.vercel.app  
GitHub Repository: https://github.com/aditya77288-web/aditya-ola-portfolio  

> Supersedes the earlier 2026-12-23 localtunnel diagnostic report (which referenced a removed `Customize` button and temporary tunnel URLs).

---

## 1. Application Framework & Version
- **React:** `^18.3.1` (`react-dom`: `^18.3.1`)
- **Vite:** `^6.0.5` (installed: `v6.4.6`, strict localhost/loopback host allowlist)
- **TypeScript:** `^5.6.3`
- **3D & Animation:** `three` `^0.170.0` (lazy-loaded after initial Hero paint), `gsap` `^3.12.7`
- **Icons:** `lucide-react` `^0.469.0`
- **Routing:** Single-page application with hash-anchor navigation (`#home`, `#about`, `#skills`, `#projects`, `#labs`, `#credentials`, `#contact`).

---

## 2. Production Architecture & Cleanup Status
- **Theme:** Style 02 Matte Black & Brushed Platinum Silver (default Dark Mode) plus high-contrast Light Mode via dot-matrix toggle.
- **Editor Removal:** The earlier `Customize` button, `PortfolioEditor.tsx`, `PortfolioEditor.css`, and `PortfolioEditorContext.tsx` have been completely removed. Shared read-only data lives in `src/context/PortfolioContext.tsx` and `src/data/portfolioData.ts`.
- **Content Scope:**
  - **3 featured cybersecurity applications** (2 completed · 1 active): CyberGuard SOC Lab (`Default: Sim · Wazuh Path`), Fraud Link Detector (`Active · 361-Test Baseline`), SentinelX (`Completed · 75 Tests · Local`).
  - **8 documented credentials & recognitions** (3 certifications, 2 job simulations, 2 technical training certificates including `2-Week AI Bootcamp`, 1 university recognition — duplicate C Square card removed).
  - **7 TryHackMe practical rooms** kept strictly separate under Practical Learning.

---

## 3. Code-Split Build & Automated Validation
- **Production build (`npm run build`):** Runs `tsc -b && vite build && node scripts/smoke-check.mjs` automatically on every Vercel deploy.
  - Main entry JS: `index-DV47oKUX.js` (`147.91 kB` / `49.07 kB` gzip)
  - Lazy 3D globe: `CyberGlobe-BzyVp8ar.js` (`9.68 kB`) + `three-vendor-BpIPfrHo.js` (`470.43 kB`)
  - CSS: `index-D35WZJ6m.css` (`81.78 kB` / `15.73 kB` gzip)
- **Automated smoke checks (`scripts/smoke-check.mjs`):** Verify required assets (CV PDF, OG image, favicon, sitemap, robots.txt), SEO meta tags, canonical demo URLs, updated wording, `useFocusTrap`, `role="tabpanel"`, strict Vite host allowlist, and zero obsolete editor residue.
- **Local browser-interaction E2E suite (`npm run test:e2e` → `scripts/e2e_check.py`):**
  - Requires Python Playwright (`requirements-e2e.txt`: `playwright>=1.49.0`).
  - Resolves browser portably via `CHROME_PATH`, system Chrome/Chromium, or Playwright Chromium.
  - Note: Vercel's Node build runs `npm run build` (TypeScript + Vite + smoke checks); it does **not** run `npm run test:e2e`.
