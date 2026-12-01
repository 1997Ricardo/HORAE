import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync("app.js", "utf8");
const sw = readFileSync("sw.js", "utf8");
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));

assert.match(app, /parsed\.scriptUrl\.trim\(\)\?parsed\.scriptUrl\.trim\(\):DEFAULT_SCRIPT_URL/);
assert.doesNotMatch(app, /Number\.isInteger\(state\.syncRevision\)\?state\.syncRevision:0/);
assert.match(app, /REVISION_REQUIRED/);
assert.match(app, /pre-pull-google-sheets/);
assert.match(app, /openPrintableReport/);
assert.match(app, /navigator\.standalone===true/);
assert.match(sw, /horae-shell-v6/);
assert.ok(vercel.headers.some((entry) => entry.source === "/sw.js"));
assert.ok(vercel.headers.some((entry) => entry.source === "/index.html"));
console.log("HORAE safety and PWA regression checks passed.");
