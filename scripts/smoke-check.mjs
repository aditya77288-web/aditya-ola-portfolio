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
}

const portfolioData = fs.readFileSync(path.join(root, "src/data/portfolioData.ts"), "utf8");
const contactTsx = fs.readFileSync(path.join(root, "src/components/Contact.tsx"), "utf8");
const credsTsx = fs.readFileSync(path.join(root, "src/components/Credentials.tsx"), "utf8");
const projectsTsx = fs.readFileSync(path.join(root, "src/components/Projects.tsx"), "utf8");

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

const viteCfg = fs.readFileSync(path.join(root, "vite.config.ts"), "utf8");
if (viteCfg.includes("allowedHosts: true") || viteCfg.includes("host: true")) {
  errors.push("Unrestricted host configuration found in vite.config.ts.");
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
