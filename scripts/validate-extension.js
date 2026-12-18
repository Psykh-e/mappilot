const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

const manifest = readJson("manifest.json");
if (manifest.manifest_version !== 3) {
  throw new Error("Manifest V3 is required.");
}

const requiredFiles = [
  "background.js",
  "content.js",
  "popup.js",
  "archive-view.js",
  "sidepanel.html",
  "archive-view.html"
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Missing required file: ${file}`);
  }
}

const bundledArchive = readJson("initial-archive.json");
if (!Array.isArray(bundledArchive.records)) {
  throw new Error("initial-archive.json must contain a records array.");
}

for (const file of ["background.js", "content.js", "popup.js", "archive-view.js"]) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  if (/Authorization:\s*`Bearer\s*\$\{apiKey\}`/.test(source) && file === "archive-view.js") {
    throw new Error("Groq secrets must not be sent from an extension page.");
  }
  if (/gsk_[A-Za-z0-9_-]+/.test(source)) {
    throw new Error(`Possible hardcoded API key found in ${file}.`);
  }
}

console.log(`Extension package validated: ${manifest.name} v${manifest.version}`);
