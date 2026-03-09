/**
 * Purge unused selectors from src/styles/framework.css using class usage from src.
 * Keeps normalize/element rules and any selector that appears in content or safelist.
 *
 * Usage: node scripts/purge-framework-css.mjs
 */
import { PurgeCSS } from "purgecss";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const frameworkPath = path.join(root, "src/styles/framework.css");

function collectFiles(dir, ext, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      collectFiles(full, ext, files);
    } else if (ext.some((x) => e.name.endsWith(x))) {
      files.push(full);
    }
  }
  return files;
}

const content = [
  ...collectFiles(path.join(root, "src"), [".astro", ".html"]),
];

const safelist = {
  standard: [
    /^w-/,
    /^wf-/,
    /^nav/,
    /^is-/,
    /^has-/,
    /^swiper/,
    /^pin-/,
    "active",
    "open",
    "closed",
    "visible",
    "hidden",
    "loading",
    "loaded",
    "error",
    "success",
  ],
  deep: [/data-/, /\[data-/],
  greedy: [
    /^w-layout/,
    /^w-nav/,
    /^w-dropdown/,
    /^w-slider/,
    /^w-tab/,
    /^w-lightbox/,
    /^w-embed/,
    /^w-form/,
    /^w-button/,
    /^w-inline-block/,
    /^w-condition/,
    /^w-dyn/,
    /^w-icon/,
    /^w-richtext/,
    /section/,
    /container/,
    /padding/,
    /spacer/,
    /hero/,
    /card/,
    /grid/,
    /flex/,
    /heading/,
    /text/,
    /button/,
    /slider/,
    /modal/,
    /overlay/,
  ],
  keyframes: true,
  variables: true,
};

async function main() {
  const original = fs.readFileSync(frameworkPath, "utf8");
  const originalLines = original.split("\n").length;

  const purgeCSSResults = await new PurgeCSS().purge({
    content,
    css: [{ raw: original }],
    safelist,
    defaultExtractor: (content) => {
      const matches = content.match(/[\w-/:]+(?<!:)/g) || [];
      const dataAttrs = content.match(/data-[\w-]+/g) || [];
      return [...matches, ...dataAttrs];
    },
  });

  if (!purgeCSSResults.length || !purgeCSSResults[0].css) {
    console.error("PurgeCSS returned no result");
    process.exit(1);
  }

  const purged = purgeCSSResults[0].css;
  const purgedLines = purged.split("\n").length;
  const originalKB = (Buffer.byteLength(original, "utf8") / 1024).toFixed(1);
  const purgedKB = (Buffer.byteLength(purged, "utf8") / 1024).toFixed(1);

  fs.writeFileSync(frameworkPath, purged, "utf8");
  console.log(`Purged framework.css: ${originalLines} → ${purgedLines} lines, ${originalKB}KB → ${purgedKB}KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
