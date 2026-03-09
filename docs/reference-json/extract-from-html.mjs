/**
 * Standalone script to extract application/ld+json and application/json from HTML.
 * Usage: node extract-from-html.mjs <path-to-html> [path-to-output-json]
 * If output path is omitted, writes to stdout.
 */
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const SCRIPT_REGEX =
  /<script(?:\s[^>]*)?\s+type\s*=\s*["'](application\/(?:ld\+json|json))["'](?:\s[^>]*)?\s*>([\s\S]*?)<\/script>/gi;
const ID_REGEX = /\bid\s*=\s*["']([^"']+)["']/i;

function extractJsonFromHtml(html) {
  const blocks = [];
  const parseErrors = [];
  let match;
  const re = new RegExp(SCRIPT_REGEX.source, "gi");
  while ((match = re.exec(html)) !== null) {
    const type = (match[1] ?? "").toLowerCase();
    const raw = (match[2] ?? "").trim();
    if (!raw) continue;
    const idMatch = match[0].match(ID_REGEX);
    const id = idMatch?.[1];
    try {
      const data = JSON.parse(raw);
      blocks.push({ data, type, id: id ?? undefined });
    } catch (e) {
      parseErrors.push({
        type,
        id: id ?? undefined,
        snippet: raw.slice(0, 200) + (raw.length > 200 ? "…" : ""),
      });
    }
  }
  return { blocks, parseErrors };
}

const htmlPath = process.argv[2];
const outPath = process.argv[3];

if (!htmlPath) {
  console.error("Usage: node extract-from-html.mjs <path-to-html> [path-to-output-json]");
  process.exit(1);
}

const resolved = htmlPath.startsWith("/") || /^[A-Za-z]:/.test(htmlPath)
  ? htmlPath
  : join(process.cwd(), htmlPath);

const html = readFileSync(resolved, "utf8");
const result = extractJsonFromHtml(html);

const json = JSON.stringify({ blocks: result.blocks, parseErrors: result.parseErrors }, null, 2);

if (outPath) {
  const outResolved = outPath.startsWith("/") || /^[A-Za-z]:/.test(outPath)
    ? outPath
    : join(process.cwd(), outPath);
  writeFileSync(outResolved, json, "utf8");
  console.error(`Extracted ${result.blocks.length} block(s), ${result.parseErrors.length} parse error(s). Written to ${outResolved}`);
} else {
  console.log(json);
}
