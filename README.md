# Aditya Ola — Cybersecurity Graduate Portfolio

[![Portfolio Live](https://img.shields.io/badge/Live-aditya--ola--portfolio.vercel.app-0d3b61?style=flat-square)](https://aditya-ola-portfolio.vercel.app)
[![CI](https://github.com/aditya77288-web/aditya-ola-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/aditya77288-web/aditya-ola-portfolio/actions/workflows/ci.yml)
[![React 18](https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

![Aditya Ola Cybersecurity Graduate Portfolio Preview](public/og-image.png)

> **Live Website:** [aditya-ola-portfolio.vercel.app](https://aditya-ola-portfolio.vercel.app)  
> **Downloadable CV:** [Aditya_Ola_Cybersecurity_CV.pdf](public/cv/Aditya_Ola_Cybersecurity_CV.pdf)

## About

I am **Aditya Ola**, a 2026 **B.Tech Computer Science & IT** graduate (fresher) from **Chandigarh University**, focused on security operations, threat detection, web application security, and defensive engineering.

This portfolio consolidates three completed cybersecurity applications, practical lab records, and seven documented credentials/recognition records for entry-level cybersecurity opportunities (**Junior SOC Analyst, SOC Analyst L1, Cybersecurity Analyst, Information Security Analyst, Junior Penetration Tester**) and **UK MSc Cyber Security applications (September 2027 intake)**.

## Education & Academic Profile

- **Degree:** Bachelor of Technology (B.Tech), Computer Science & IT
- **Institution:** Chandigarh University (`2022–2026`)
- **CGPA:** `6.67 / 10`
- **English Proficiency:** IELTS Academic — **Overall Band 7.0**
- **Academic Objective:** Planning to pursue MSc Cyber Security in the United Kingdom — September 2027 intake.

## Featured Cybersecurity Projects

| Project | Focus | Live Demo | Source Code | Latest Documented Test Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **CyberGuard SOC Lab** | 10-module SOC operations, Sigma rules, MITRE ATT&CK, Simulation + optional Wazuh Live path | [Live App](https://cyberguard-soc-lab-portfolio.vercel.app) | [GitHub](https://github.com/aditya77288-web/cyberguard-soc-lab-portfolio) | README documents **134 automated tests across 12 test files** (`node:test` via `tsx`) |
| **Fraud Link Detector** | 11 URL heuristics, 0–100 risk score, DNS/RDAP recon, SSRF-safe redirects, optional threat feeds | [Live App](https://fraud-link-detector-phi.vercel.app) | [GitHub](https://github.com/aditya77288-web/fraud-link-detector) | Final remediation PR documented **361/361 automated tests across 16 specs** + 4 standalone defang tests *(distinct from latest main-branch CI workflow status)* |
| **SentinelX** | Loopback-first web-app security assessment, OWASP/CWE, FIRST CVSS v3.1, SHA-256 Evidence Vault | Local workspace only | [GitHub](https://github.com/aditya77288-web/web-application-security-lab) | README documents **75 tests across 20 suites** (`0` failures) + Playwright/`axe-core` checks across 17 states |

## Technical Skills

- **SOC & Defensive Security:** SIEM fundamentals, alert triage, Sigma-style rules, MITRE ATT&CK mapping, Wazuh concepts, incident reporting, threat intelligence
- **Web & Application Security:** OWASP Top 10, SQLi & XSS concepts, Burp Suite, OWASP ZAP, OWASP Juice Shop, Nmap, CVSS v3.1
- **Networking & OS:** TCP/IP, OSI, DNS, HTTP/HTTPS, Wireshark, Linux / Kali Linux, Windows fundamentals, Bash / PowerShell basics
- **Programming & Engineering:** TypeScript, JavaScript, Python, SQL, React 19, Node.js, Express 4, SQLite, Vite, Tailwind CSS, Docker, Git & GitHub Actions

## Documented Credentials & Recognition Records (7)

Separated strictly by category (TryHackMe rooms are listed separately as Practical Learning):

1. **Fortinet NSE 1 — Certified in Cybersecurity** *(Certification)* · 21 Oct 2026 (Valid until 25 Oct 2028) · ID: `6208696248AO`
2. **Fortinet NSE 2 — Certified in Cybersecurity** *(Certification)* · 26 Oct 2026 (Valid until 25 Oct 2028) · ID: `8617616452AO`
3. **Introduction to Cybersecurity — Cisco Networking Academy** *(Certification)* · 15 Oct 2026 · ID: `be6a9d7d-8ec3-42a0-b4d8-caa18f801c0b`
4. **Tata Cybersecurity Analyst — Forage** *(Virtual Job Simulation)* · 22 Oct 2026
5. **Mastercard Cybersecurity — Forage** *(Virtual Job Simulation)* · 19 Dec 2026
6. **1-Day Cybersecurity & Ethical Hacking Bootcamp — RecMeet Academy** *(Technical Training)* · 29 Nov 2026 · ID: `RMA-2026-BC1-1163`
7. **Certificate of Appreciation — Two Years of Volunteering** *(University Recognition, C Square Club & Dept. of CSE, Chandigarh University)* · Ref: `CU/CSE2/CS/2026/GG/COP/0128`

**Practical Learning (separate from certifications):** 7 completed TryHackMe guided rooms & exercises.

## Tech Stack & Portfolio Features

- **Frontend:** React 18.3, TypeScript 5.6, Vite 6
- **3D & Motion:** Three.js interactive `CyberGlobe` (with off-screen pause & reduced-motion fallback), GSAP ScrollTrigger reveals, floating 2D canvas `ParticleField`, GPU cursor spotlight, and global 3D card tilt
- **Design & Accessibility:** Matte Black & Brushed Platinum Silver dark theme + high-contrast daylight light theme, semantic landmarks, skip link, keyboard focus rings, modal/lightbox Escape navigation, and `prefers-reduced-motion` support
- **Performance:** Rollup manual chunk splitting (`react-vendor`, `three`, `gsap`, `icons`), lazy-loaded below-the-fold project/certificate media with explicit dimensions, and `decoding="async"`
- **SEO & Sharing:** Canonical URL, Open Graph & Twitter/X card metadata, custom SVG favicon, `og-image.png`, and Schema.org JSON-LD (`Person` + `WebSite`)

## Local Development

```bash
# Install dependencies
npm ci

# Start local dev server (http://localhost:5174)
npm run dev

# Type-check & build for production
npm run typecheck
npm run build

# Preview production build (http://localhost:4174)
npm run preview
```

## Deployment

Production is hosted on **Vercel** at [https://aditya-ola-portfolio.vercel.app](https://aditya-ola-portfolio.vercel.app) using the Vite static build (`dist/`). CI checks run automatically on pushes and pull requests to `main` via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Contact

- **Email:** [adichoudhary18@gmail.com](mailto:adichoudhary18@gmail.com)
- **GitHub:** [github.com/aditya77288-web](https://github.com/aditya77288-web)
- **LinkedIn:** [linkedin.com/in/aditya-kumar-0b70b2446](https://www.linkedin.com/in/aditya-kumar-0b70b2446)
- **Location:** Chirawa, Rajasthan, India
