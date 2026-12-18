const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

test("manifest declares MV3 and required extension surfaces", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.background.service_worker, "background.js");
  assert.equal(manifest.side_panel.default_path, "sidepanel.html");
  assert.ok(manifest.content_scripts.some((entry) => entry.js.includes("content.js")));
});

test("extension package does not include logo assets or icon declarations", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
  assert.equal(manifest.icons, undefined);
  assert.equal(manifest.action.default_icon, undefined);
  assert.equal(fs.existsSync(path.join(root, "logo_512x512.png")), false);
});

test("bundled initial archive is valid JSON with a records array", () => {
  const archive = JSON.parse(fs.readFileSync(path.join(root, "initial-archive.json"), "utf8"));
  assert.ok(Array.isArray(archive.records));
});

test("extension source files exist and contain no hardcoded Groq key pattern", () => {
  for (const file of ["background.js", "content.js", "popup.js", "archive-view.js"]) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    assert.doesNotMatch(source, /gsk_[A-Za-z0-9_-]+/, `${file} contains a possible hardcoded key`);
  }
});
