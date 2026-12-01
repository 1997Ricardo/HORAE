import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync("app.js", "utf8");
const sw = readFileSync("sw.js", "utf8");
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));

assert.match(app, /scriptUrl:\(typeof parsed\.scriptUrl==="string"/);
assert.ok(app.includes("REVISION_REQUIRED"));
assert.ok(app.includes('record.billingType==="fixed"?{...record,start:"",end:""}:record'));
const backend = readFileSync("Code.gs", "utf8");
assert.ok(backend.includes("if (record.billingType !== 'fixed')"));

assert.ok(app.includes("pre-pull-google-sheets"));
assert.ok(app.includes("La revisión remota se conserva para permitir una sincronización segura."));
assert.ok(app.includes("openPrintableReport"));
assert.ok(app.includes("navigator.standalone===true"));
assert.ok(sw.includes('const CACHE_NAME = `${CACHE_PREFIX}v8`;'));
assert.ok(vercel.headers.some((entry) => entry.source === "/sw.js"));
assert.ok(vercel.headers.some((entry) => entry.source === "/index.html"));
assert.ok(vercel.headers.some((entry) => entry.source === "/"));
console.log("HORAE safety and PWA regression checks passed.");
