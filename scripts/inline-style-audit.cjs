const fs = require("fs");
const path = require("path");
const refDir = path.join("C:\\Users\\vashe\\OneDrive\\Desktop\\reference-html");
const srcDir = path.join(process.cwd(), "src");
const refFiles = fs.readdirSync(refDir).filter((f) => f.endsWith(".html"));
const styleRegex = /style\s*=\s*"([^"]+)"/gi;
const refStyles = new Map();
for (const file of refFiles) {
  const content = fs.readFileSync(path.join(refDir, file), "utf8");
  let m;
  while ((m = styleRegex.exec(content))) {
    const style = m[1].trim();
    if (!style) continue;
    refStyles.set(style, (refStyles.get(style) || 0) + 1);
  }
}
const srcFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(astro|ts|tsx|js|jsx|css|html)$/.test(entry.name)) srcFiles.push(full);
  }
}
walk(srcDir);
const srcStyles = new Set();
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  let m;
  while ((m = styleRegex.exec(content))) {
    const style = m[1].trim();
    if (style) srcStyles.add(style);
  }
}
const missing = [...refStyles.entries()]
  .filter(([style]) => !srcStyles.has(style))
  .sort((a, b) => b[1] - a[1]);
const report = {
  summary: {
    referenceFiles: refFiles.length,
    referenceInlineStyleCount: [...refStyles.values()].reduce((a, b) => a + b, 0),
    referenceInlineStyleUnique: refStyles.size,
    srcInlineStyleUnique: srcStyles.size,
    missingInlineStyleUnique: missing.length,
  },
  missingInlineStyles: missing.slice(0, 200).map(([style, count]) => ({ style, count })),
};
fs.writeFileSync(
  path.join(process.cwd(), "data", "reference-inline-style-audit.json"),
  JSON.stringify(report, null, 2)
);
console.log("Written data/reference-inline-style-audit.json", report.summary);
