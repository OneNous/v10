/**
 * One-off: extract unique class names from src (components, pages, layouts).
 * Usage: node scripts/extract-classes.js
 * Output: JSON array of unique class names to stdout.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const srcDir = path.join(__dirname, "..", "src");
const ext = [".astro", ".html"];
const classRegex = /class=["']([^"']*)["']/g;

const seen = new Set();

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      walk(full);
      continue;
    }
    if (!ext.some((x) => e.name.endsWith(x))) continue;
    const text = fs.readFileSync(full, "utf8");
    let m;
    while ((m = classRegex.exec(text)) !== null) {
      const tokens = m[1].trim().split(/\s+/);
      tokens.forEach((t) => t && seen.add(t));
    }
  }
}

walk(srcDir);
const sorted = Array.from(seen).sort();
console.log(JSON.stringify(sorted, null, 0));
