const fs = require("node:fs");
const path = require("node:path");

function getBuildRevision() {
  const buildIdPath = path.join(process.cwd(), ".next", "BUILD_ID");
  if (!fs.existsSync(buildIdPath)) return String(Date.now());
  return fs.readFileSync(buildIdPath, "utf8").trim();
}

const buildRev = getBuildRevision();

// Lightweight PWA precache: keep install essentials tiny so first visit on mobile
// stays fast (avoid dumping 20+ MB of MP3 audio or all 129 routes' JS chunks).
module.exports = {
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  globDirectory: "public",
  globPatterns: ["icons/**/*.{svg,png}", "manifest.webmanifest"],
  globIgnores: ["sw.js", "sw.js.map"],
  additionalPrecacheEntries: [{ url: "/manifest.webmanifest", revision: buildRev }],
};
