# Aditya Ola — Cybersecurity Graduate Portfolio

A desktop-first personal portfolio presenting cybersecurity projects, practical security learning, academic background, technical skills, documented credentials, and project evidence.

- **Live portfolio:** https://aditya-ola-portfolio.vercel.app
- **Repository:** https://github.com/aditya77288-web/aditya-ola-portfolio
- **CV:** [public/cv/Aditya_Ola_Cybersecurity_CV.pdf](public/cv/Aditya_Ola_Cybersecurity_CV.pdf)

## Technology

React 18, TypeScript, Vite 6, Three.js, GSAP, and Lucide icons.

## Featured projects

1. **CyberGuard SOC Lab** — Educational SOC workflow simulation with synthetic telemetry, detection-oriented workflows, incident handling, and documented scope limitations.
   - [Source repository](https://github.com/aditya77288-web/cyberguard-soc-lab-portfolio)
   - [Live demonstration](https://cyberguard-soc-lab-portfolio.vercel.app)
2. **Fraud Link Detector** — Suspicious-URL analysis with deterministic structural checks, DNS/RDAP reconnaissance, and defensive redirect inspection.
   - [Source repository](https://github.com/aditya77288-web/fraud-link-detector)
   - [Live demonstration](https://fraud-link-detector-phi.vercel.app)
3. **SentinelX** — Loopback-first, single-user application-security assessment workspace with structured findings, evidence integrity, retesting, and reporting.
   - [Source repository](https://github.com/aditya77288-web/web-application-security-lab)

Project-specific scope, testing evidence, synthetic-data disclosures, and operating limitations are documented in the portfolio and the corresponding project repositories.

## Getting started

### Prerequisites

- Node.js 22
- npm (included with Node.js)
- Python 3.10+ only for the optional desktop browser test suite

### Install and run

```bash
npm ci
npm run dev
```

Vite serves the local development app at `http://127.0.0.1:5174`.

### Build and validate

```bash
npm run build
npm run preview
```

The production build runs TypeScript project checks, builds the Vite bundle, and executes `scripts/smoke-check.mjs`. The preview server uses `http://127.0.0.1:4174`.

The smoke check validates required public files, SEO metadata, canonical project URLs, accessibility hooks and tab roles, the Vite host allowlist, the absence of legacy editor/source paths, and the portfolio's IELTS-score exclusion rule.

### Desktop browser tests

Install the Python test dependency and a Playwright Chromium browser:

```bash
python -m pip install -r requirements-e2e.txt
python -m playwright install chromium
npm run build
npm run test:e2e
```

The E2E script can use `CHROME_PATH`, a system Chrome/Chromium binary, or Playwright's bundled Chromium. It checks desktop navigation, theme switching, skill and credential keyboard navigation, project modals, gallery controls, CV download behaviour, absence of editor controls, and uncaught browser errors.

The same build and browser tests run in GitHub Actions for pushes to `main` and `chore/**` branches and for pull requests targeting `main`.

## Repository map

```text
src/
  components/     Active page sections and visual components
  context/        Read-only portfolio content/style provider
  data/           Single source of portfolio content
  hooks/          Theme, navigation, animation, and accessibility hooks
  styles/         Global styles and design tokens
  App.tsx         Page composition
  main.tsx        React entry point and global providers
public/
  assets/         Supporting project evidence and diagrams
  certificates/  Credential and recognition images
  cv/             Public CV PDF
  projects/       Selected project screenshots and demo GIFs
scripts/           Build smoke checks and desktop E2E test
docs/              Architecture, testing, and quality notes
```

## Content accuracy and transparency

- The portfolio's canonical content is maintained in `src/data/portfolioData.ts`.
- The portfolio is read-only; it does not include a content editor or edit-mode controls.
- Practical TryHackMe rooms are listed separately from formal credentials and recognitions.
- Simulated SOC telemetry, local-only assessment workflows, provisional findings, and project limitations are disclosed rather than presented as production capabilities.
- AI-assisted development resources (ChatGPT, Claude, and Google AI Studio) are disclosed as workflow aids, not as embedded runtime AI features.
- The IELTS score is intentionally excluded from the portfolio.

## License

Original source code, scripts, configuration files, and project documentation authored for this repository are available under the scoped MIT license in [LICENSE](LICENSE). The license does **not** cover personal records, the CV, certificates, photographs, logos, trademarks, screenshots, videos, GIFs, or other third-party and media assets in `public/`, except where an individual file carries its own license or permission notice. Review the scope in `LICENSE` before reusing repository material.

## Documentation

- [Architecture overview](docs/architecture/ARCHITECTURE.md)
- [Development and testing guide](docs/development/TESTING.md)
- [Website inspection report](docs/quality/WEBSITE-INSPECTION-REPORT.md)

## Deployment

The repository is connected to Vercel. Production builds use `npm run build`. GitHub Actions validates pushes to `main` and `chore/**` branches, plus pull requests targeting `main`. No Vercel CLI or paid Vercel feature is required for routine Git-based deployment.
