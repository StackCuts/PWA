const fs = require("node:fs");
const path = require("node:path");

function collectNextStaticEntries() {
  const staticRoot = path.join(process.cwd(), ".next", "static");
  if (!fs.existsSync(staticRoot)) return [];
  const entries = [];
  const walk = (dir) => {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) {
        if (item.name === "development") continue;
        walk(full);
      } else if (!item.name.endsWith(".map")) {
        const rel = path.relative(staticRoot, full).split(path.sep).join("/");
        entries.push({ url: `/_next/static/${rel}`, revision: null });
      }
    }
  };
  walk(staticRoot);
  return entries;
}

function getBuildRevision() {
  const buildIdPath = path.join(process.cwd(), ".next", "BUILD_ID");
  if (!fs.existsSync(buildIdPath)) return String(Date.now());
  return fs.readFileSync(buildIdPath, "utf8").trim();
}

const buildRev = getBuildRevision();
const coreAppRoutes = [
  "/",
  "/home",
  "/books",
  "/practice",
  "/profile",
  "/login",
  "/upgrade",
].map((url) => ({ url, revision: buildRev }));

module.exports = {
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  globDirectory: "public",
  globPatterns: ["**/*.{svg,png,ico,webmanifest,woff2,mp3}"],
  globIgnores: ["sw.js", "sw.js.map"],
  additionalPrecacheEntries: [...coreAppRoutes, ...collectNextStaticEntries()],
};
