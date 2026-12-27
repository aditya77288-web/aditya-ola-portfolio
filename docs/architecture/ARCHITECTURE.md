# Portfolio architecture

## Overview

This repository contains a React 18 single-page portfolio built with TypeScript and Vite. It presents academic background, skills, featured cybersecurity projects, practical learning, credentials, and contact information.

The portfolio is a read-only presentation application. It does not include a content editor, edit mode, import/export controls, or a portfolio administration interface.

## Application entry and composition

1. `index.html` provides the document shell, SEO metadata, social preview metadata, theme bootstrap, and the React mount point.
2. `src/main.tsx` loads the design tokens and global styles, then mounts the application inside `PortfolioProvider`.
3. `src/App.tsx` composes the page, navigation, visual background layers, and the visible portfolio sections.
4. Top-level files in `src/components/` implement the active page sections and shared visual elements. Their section styles are colocated in matching CSS files.
5. `src/hooks/` contains reusable theme, section-transition, scroll-animation, card-tilt, and focus-management behaviour.

## Content and presentation state

- `src/data/portfolioData.ts` is the single canonical source for profile information, projects, skills, timeline, credentials, learning areas, and supporting evidence.
- `src/context/PortfolioContext.tsx` exposes a fixed, read-only state derived from that data and applies theme-dependent CSS variables.
- `src/hooks/useTheme.ts` handles the user's dark/light theme preference.
- Content changes should be made in the canonical data file, then reviewed in the relevant active section. Do not add a second portfolio data model.

## Visual and interaction components

- `Hero.tsx` loads the CyberGlobe visual lazily so the 3D dependency does not need to block the initial page module.
- `CyberGlobe.tsx` contains the active Three.js globe implementation and its CSS fallback.
- `Navbar.tsx` and `DotMatrixThemeToggle.tsx` provide navigation and theme selection.
- `Projects.tsx` and `Credentials.tsx` implement details dialogs and media/certificate lightboxes.
- `useFocusTrap.ts` provides keyboard focus management for modal experiences.
- `Skills.tsx` and `Credentials.tsx` expose tab/tabpanel semantics and keyboard navigation.

## Public assets

- `public/projects/` contains selected screenshots and demonstration GIFs referenced by the canonical portfolio data.
- `public/certificates/` contains the credential and recognition images shown in the portfolio.
- `public/cv/` contains the downloadable CV.
- `public/assets/` retains supporting project evidence, screenshots, architecture diagrams, and the CyberGuard demonstration report. Keep this material unless a specific asset is confirmed obsolete.

## Build and hosting

- Vite builds the client bundle into `dist/`.
- TypeScript project checks run before the Vite production build.
- `scripts/smoke-check.mjs` validates required files, metadata, links, accessibility hooks, host restrictions, and source-cleanliness rules.
- Vercel deploys the Git-connected repository. The Vite development and preview servers are restricted to loopback hostnames in `vite.config.ts`.

## Maintenance rules

- Keep the portfolio read-only; do not reintroduce editor controls or editor persistence.
- Keep all profile facts and public-facing counts in one canonical data module.
- Preserve source evidence and project-scope disclosures. Do not claim a simulation is a production SOC or a local-only assessment tool is a hosted multi-user service.
- Keep secrets, local environment files, browser profiles, Python caches, and build output out of Git.
- Update documentation and smoke checks whenever the repository structure or validation workflow changes.
