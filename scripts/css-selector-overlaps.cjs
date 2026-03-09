const fs = require("fs");
const path = require("path");
const cssDir = path.join(process.cwd(), "src", "styles");
const cssFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".css")) cssFiles.push(full);
  }
}
walk(cssDir);
function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}
function looksLikeSelector(sel) {
  if (!sel) return false;
  const trimmed = sel.trim();
  if (!trimmed) return false;
  if (/^(\d+(\.\d+)?%?|from|to)$/.test(trimmed)) return false;
  if (/:\s/.test(trimmed)) return false;
  if (trimmed.includes(";")) return false;
  if (!/[a-zA-Z_#\[]/.test(trimmed)) return false;
  return true;
}
const selectorMap = new Map();
for (const file of cssFiles) {
  const raw = fs.readFileSync(file, "utf8");
  const css = stripComments(raw);
  const blocks = css.split("{");
  for (let i = 0; i < blocks.length - 1; i++) {
    const selectorPart = blocks[i].trim();
    if (!selectorPart || selectorPart.startsWith("@")) continue;
    const selectors = selectorPart.split(",").map((s) => s.trim()).filter(looksLikeSelector);
    for (const sel of selectors) {
      if (!selectorMap.has(sel)) selectorMap.set(sel, new Set());
      selectorMap.get(sel).add(path.relative(process.cwd(), file));
    }
  }
}
const conflicts = [...selectorMap.entries()]
  .filter(([, files]) => files.size > 1)
  .map(([selector, files]) => ({
    selector,
    files: [...files].sort(),
    count: files.size,
  }))
  .sort((a, b) => b.count - a.count || a.selector.localeCompare(b.selector));
const report = {
  summary: {
    cssFiles: cssFiles.length,
    uniqueSelectors: selectorMap.size,
    overlappingSelectors: conflicts.length,
  },
  overlaps: conflicts.slice(0, 200),
};
fs.writeFileSync(
  path.join(process.cwd(), "data", "css-selector-overlaps.json"),
  JSON.stringify(report, null, 2)
);
console.log("Written data/css-selector-overlaps.json", report.summary);
