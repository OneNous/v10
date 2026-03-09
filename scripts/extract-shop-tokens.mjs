#!/usr/bin/env node
/**
 * Extract design tokens from main site variables.css for the Shopify theme.
 * Single source of truth: src/styles/variables.css → theme assets/coilshield-tokens.css
 *
 * Usage: node scripts/extract-shop-tokens.mjs [--out path/to/assets]
 * Env:   THEME_ASSETS_PATH=path/to/theme/assets (alternative to --out)
 */

import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const DEFAULT_THEME_ASSETS = join(
  ROOT,
  "docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/assets"
);

function getOutDir() {
  const envPath = process.env.THEME_ASSETS_PATH;
  if (envPath) return envPath;
  const outIndex = process.argv.indexOf("--out");
  if (outIndex !== -1 && process.argv[outIndex + 1]) {
    return process.argv[outIndex + 1];
  }
  return DEFAULT_THEME_ASSETS;
}

function extractRootBlock(css) {
  const start = css.indexOf(":root {");
  if (start === -1) return null;
  let depth = 0;
  let i = css.indexOf("{", start);
  for (; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(start, i + 1);
    }
  }
  return null;
}

/** Extract responsive :root overrides from variables.css (section starting at Responsive container overrides comment to EOF). */
function extractResponsiveSection(css) {
  const marker = "/* Responsive container overrides */";
  const idx = css.indexOf(marker);
  if (idx === -1) return "";
  return css.slice(idx).trimEnd();
}

const variablesPath = join(ROOT, "src/styles/variables.css");
const outDir = getOutDir();
const outPath = join(outDir, "coilshield-tokens.css");

const css = readFileSync(variablesPath, "utf8");
const rootBlock = extractRootBlock(css);
if (!rootBlock) {
  console.error("Could not find :root { ... } in variables.css");
  process.exit(1);
}

const responsiveSection = extractResponsiveSection(css);
const responsivePart = responsiveSection ? "\n\n" + responsiveSection : "";

const header = `/* CoilShield design tokens for Shopify theme. Do not edit by hand.
   Generated from src/styles/variables.css. Run: npm run export-shop-tokens
   Includes :root + responsive @media :root overrides.
*/\n\n`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, header + rootBlock + responsivePart, "utf8");
console.log("Wrote", outPath);
