# Aditya Ola — Cybersecurity Graduate Portfolio

Personal cybersecurity and technical portfolio built with React 18, TypeScript, Vite 6, Three.js (lazy-loaded 3D globe), and GSAP.

- **Live Site:** https://aditya-ola-portfolio.vercel.app
- **GitHub:** https://github.com/aditya77288-web/aditya-ola-portfolio
- **CV:** [public/cv/Aditya_Ola_Cybersecurity_CV.pdf](public/cv/Aditya_Ola_Cybersecurity_CV.pdf)

## Featured Projects

1. **CyberGuard SOC Lab** — 10-module SOC operations workflow (default synthetic simulation telemetry; optional read-only Wazuh integration path).
   - Repo: https://github.com/aditya77288-web/cyberguard-soc-lab-portfolio
   - Live: https://cyberguard-soc-lab-portfolio.vercel.app
2. **Fraud Link Detector** — Deterministic URL analysis, DNS/RDAP recon, SSRF-safe redirect inspection, and 361-test main-branch baseline (actively developed).
   - Repo: https://github.com/aditya77288-web/fraud-link-detector
   - Live: https://fraud-link-detector-phi.vercel.app
3. **SentinelX** — Loopback-first, single-user web application security assessment workspace with CVSS v3.1 scoring, SHA-256 Evidence Vault, gated retesting, and 75 tests across 20 suites.
   - Repo: https://github.com/aditya77288-web/web-application-security-lab

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server (127.0.0.1:5174)
npm run build      # Type-check, build production bundle, and run smoke checks
npm run preview    # Preview dist/ locally (127.0.0.1:4174)
npm run check      # Run automated smoke checks on dist/, assets, URLs, and SEO files
npm run test:e2e   # Run desktop Playwright E2E checks locally (requires Python Playwright)
```

> **Note:** Vercel production builds execute `npm run build` (`tsc -b && vite build && node scripts/smoke-check.mjs`). The optional desktop browser-interaction suite (`npm run test:e2e`) is run locally and requires Python Playwright:
>
> ```bash
> pip install -r requirements-e2e.txt
> python -m playwright install chromium   # Optional if Google Chrome is already installed
> npm run test:e2e
> ```
>
> `scripts/e2e_check.py` auto-detects `CHROME_PATH`, system Chrome/Chromium, or Playwright's bundled Chromium (no hardcoded OS path).

## Notes on Accuracy & Transparency

- Practical TryHackMe rooms (7) are kept strictly separate from formal credentials and recognitions (8).
- Original OWASP Juice Shop database-error observations are labelled provisional; basic XSS checks are recorded as not demonstrated.
- AI-assisted development tools (ChatGPT, Claude, Google AI Studio) are disclosed as engineering workflow aids, not runtime AI features.
