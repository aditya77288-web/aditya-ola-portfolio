import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

function checkExists(relPath) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) errors.push(`Missing required file: ${relPath}`);
  return full;
}

const distIndexPath = checkExists("dist/index.html");
checkExists("public/cv/Aditya_Ola_Cybersecurity_CV.pdf");
checkExists("public/og-image.png");
checkExists("public/favicon.svg");
checkExists("public/sitemap.xml");
checkExists("public/robots.txt");
checkExists("src/hooks/useFocusTrap.ts");

if (fs.existsSync(distIndexPath)) {
  const html = fs.readFileSync(distIndexPath, "utf8");
  for (const tag of [
    'rel="canonical"',
    'property="og:image"',
    'name="twitter:card"',
    'href="/favicon.svg"',
    "aditya-portfolio-theme-v2",
  ]) {
    if (!html.includes(tag)) errors.push(`dist/index.html missing ${tag}`);
  }
  if (/verified credentials/i.test(html)) {
    errors.push('dist/index.html still contains overstated "verified credentials".');
  }
}

const portfolioData = fs.readFileSync(path.join(root, "src/data/portfolioData.ts"), "utf8");
const contactTsx = fs.readFileSync(path.join(root, "src/components/Contact.tsx"), "utf8");
const credsTsx = fs.readFileSync(path.join(root, "src/components/Credentials.tsx"), "utf8");
const projectsTsx = fs.readFileSync(path.join(root, "src/components/Projects.tsx"), "utf8");
const heroTsx = fs.readFileSync(path.join(root, "src/components/Hero.tsx"), "utf8");
const navbarTsx = fs.readFileSync(path.join(root, "src/components/Navbar.tsx"), "utf8");

if (portfolioData.includes("-git-main-aditya77288-3690.vercel.app") || contactTsx.includes("-git-main-aditya77288-3690.vercel.app")) {
  errors.push("Stale branch preview URL found (-git-main-aditya77288-3690.vercel.app).");
}
if (!portfolioData.includes("https://cyberguard-soc-lab-portfolio.vercel.app")) {
  errors.push("Missing canonical CyberGuard live URL.");
}
if (!portfolioData.includes("https://fraud-link-detector-phi.vercel.app")) {
  errors.push("Missing canonical Fraud Link Detector live URL.");
}
if (credsTsx.includes("7 Verified Documents")) {
  errors.push('Outdated label "7 Verified Documents" still present.');
}
if (projectsTsx.includes("Live Testing GIFs")) {
  errors.push('Outdated heading "Live Testing GIFs" still present.');
}
if (/Three completed|3 completed projects/i.test(portfolioData)) {
  errors.push('Inconsistent "Three completed" / "3 completed projects" phrasing still present.');
}
for (const [name, src] of [
  ["Hero.tsx", heroTsx],
  ["Projects.tsx", projectsTsx],
  ["Credentials.tsx", credsTsx],
  ["Navbar.tsx", navbarTsx],
]) {
  if (!src.includes("useFocusTrap")) {
    errors.push(`${name} does not wire useFocusTrap.`);
  }
}

const viteCfg = fs.readFileSync(path.join(root, "vite.config.ts"), "utf8");
if (viteCfg.includes("allowedHosts: true") || viteCfg.includes("host: true")) {
  errors.push("Unrestricted host configuration found in vite.config.ts.");
}

const obsoletePaths = [
  "src/context/PortfolioEditorContext.tsx",
  "src/components/PortfolioEditor.tsx",
  "src/data/portfolio.ts",
  "src/index.css",
  "src/utils/urlHeuristics.ts",
  "src/components/projects",
  "src/components/sections",
  "src/components/three",
  "src/components/ui",
];
for (const relPath of obsoletePaths) {
  if (fs.existsSync(path.join(root, relPath))) {
    errors.push(`Obsolete legacy source path is still present: ${relPath}`);
  }
}

function collectSourceFiles(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...collectSourceFiles(full));
    else if (/\.(tsx?|css)$/.test(entry.name)) found.push(full);
  }
  return found;
}

const editorResiduePatterns = [
  /PortfolioEditorContext/,
  /usePortfolioEditor/,
  /openEditorTab/,
  /\beditMode\b/,
  /is-editable-section/,
  /section-edit-badge/,
  /edit-mode-active/,
  /data-edit-label/,
];

for (const sourcePath of collectSourceFiles(path.join(root, "src"))) {
  const source = fs.readFileSync(sourcePath, "utf8");
  for (const pattern of editorResiduePatterns) {
    if (pattern.test(source)) {
      errors.push(`Obsolete editor code found in ${path.relative(root, sourcePath)}.`);
    }
  }
  if (/\\bIELTS\\b|Overall\\s+7(?:\\.0)?/i.test(source)) {
    errors.push(`IELTS score content must not be included in portfolio source: ${path.relative(root, sourcePath)}.`);
  }
}

const skillsTsx = fs.readFileSync(path.join(root, "src/components/Skills.tsx"), "utf8");
if (!skillsTsx.includes('role="tabpanel"') || !credsTsx.includes('role="tabpanel"')) {
  errors.push('Missing role="tabpanel" in Skills.tsx or Credentials.tsx.');
}

if (errors.length > 0) {
  console.error("Smoke check FAILED:");
  for (const err of errors) console.error(" -", err);
  process.exit(1);
}

const assetDir = path.join(root, "dist/assets");
if (fs.existsSync(assetDir)) {
  const jsFiles = fs
    .readdirSync(assetDir)
    .filter((f) => f.endsWith(".js"))
    .map((f) => ({
      name: f,
      kb: (fs.statSync(path.join(assetDir, f)).size / 1024).toFixed(1),
    }));
  console.log("JS chunks:", jsFiles.map((f) => `${f.name} (${f.kb} kB)`).join(", "));
}
console.log("Smoke check PASSED (0 errors).");
