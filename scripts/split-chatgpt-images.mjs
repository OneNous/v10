/**
 * Split each image in public/assets/images/chatgpt into 4 images by
 * detecting the white dividing lines and cropping so no white border
 * is included. Output: one subfolder per source image with 1.png–4.png
 * so each set is clearly grouped.
 */
import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { join, parse } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CHATGPT_DIR = join(__dirname, "..", "public", "assets", "images", "chatgpt");

const WHITE_THRESHOLD = 250;   // R,G,B >= this = white
const MIN_BORDER_PX = 2;       // minimum run length to count as border
const SAMPLE_ROW_RATIO = 0.5;  // sample vertical border at this row (0–1)
const SAMPLE_COL_RATIO = 0.5;  // sample horizontal border at this column

function isWhite(data, i, channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  return r >= WHITE_THRESHOLD && g >= WHITE_THRESHOLD && b >= WHITE_THRESHOLD;
}

/**
 * Find white runs in a row. Returns array of { start, end }.
 */
function findWhiteRunsInRow(data, width, height, channels, rowIndex) {
  const rowStart = rowIndex * width * channels;
  const runs = [];
  let runStart = null;

  for (let x = 0; x < width; x++) {
    const i = rowStart + x * channels;
    const w = isWhite(data, i, channels);
    if (w) {
      if (runStart === null) runStart = x;
    } else {
      if (runStart !== null) {
        if (x - runStart >= MIN_BORDER_PX) runs.push({ start: runStart, end: x });
        runStart = null;
      }
    }
  }
  if (runStart !== null && width - runStart >= MIN_BORDER_PX) {
    runs.push({ start: runStart, end: width });
  }
  return runs;
}

/** Pick the vertical divider: prefer the run that is closest to the center (width/2). */
function chooseVerticalRun(runs, width) {
  if (runs.length === 0) return null;
  const center = width / 2;
  runs.sort((a, b) => {
    const midA = (a.start + a.end) / 2;
    const midB = (b.start + b.end) / 2;
    return Math.abs(midA - center) - Math.abs(midB - center);
  });
  return runs[0];
}

/**
 * Find white runs in a column. Returns array of { start, end }.
 */
function findWhiteRunsInColumn(data, width, height, channels, colIndex) {
  const runs = [];
  let runStart = null;

  for (let y = 0; y < height; y++) {
    const i = (y * width + colIndex) * channels;
    const w = isWhite(data, i, channels);
    if (w) {
      if (runStart === null) runStart = y;
    } else {
      if (runStart !== null) {
        if (y - runStart >= MIN_BORDER_PX) runs.push({ start: runStart, end: y });
        runStart = null;
      }
    }
  }
  if (runStart !== null && height - runStart >= MIN_BORDER_PX) {
    runs.push({ start: runStart, end: height });
  }
  return runs;
}

/** Pick the horizontal divider: prefer the run closest to center (height/2). Ignore full-height runs. */
function chooseHorizontalRun(runs, height) {
  if (runs.length === 0) return null;
  const center = height / 2;
  const filtered = runs.filter((r) => r.end - r.start < height * 0.9);
  if (filtered.length === 0) return null;
  filtered.sort((a, b) => {
    const midA = (a.start + a.end) / 2;
    const midB = (b.start + b.end) / 2;
    return Math.abs(midA - center) - Math.abs(midB - center);
  });
  return filtered[0];
}

/**
 * Sanitize base name for use as folder name (no spaces, safe chars).
 */
function sanitizeBaseName(name) {
  return name
    .replace(/\s+/g, "-")
    .replace(/[,]/g, "")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function detectBorders(inputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const channels = info.channels || 4;
  const rowSample = Math.floor(height * SAMPLE_ROW_RATIO);
  const colSample = Math.floor(width * SAMPLE_COL_RATIO);

  const verticalRuns = findWhiteRunsInRow(data, width, height, channels, rowSample);
  const verticalRun = chooseVerticalRun(verticalRuns, width);

  // Sample horizontal border in a column OUTSIDE the vertical white line (otherwise we get full height)
  let colForHorizontal = colSample;
  if (verticalRun && colForHorizontal >= verticalRun.start && colForHorizontal < verticalRun.end) {
    colForHorizontal = verticalRun.start > 10 ? Math.floor(verticalRun.start / 2) : width - 10;
  }
  const horizontalRuns = findWhiteRunsInColumn(data, width, height, channels, colForHorizontal);
  const horizontalRun = chooseHorizontalRun(horizontalRuns, height);

  let vStart = 0;
  let vEnd = width;
  let hStart = 0;
  let hEnd = height;

  if (verticalRun) {
    vStart = verticalRun.start;
    vEnd = verticalRun.end;
  } else {
    const mid = Math.floor(width / 2);
    vStart = mid - 1;
    vEnd = mid + 1;
  }

  if (horizontalRun) {
    hStart = horizontalRun.start;
    hEnd = horizontalRun.end;
  } else {
    const mid = Math.floor(height / 2);
    hStart = mid - 1;
    hEnd = mid + 1;
  }

  return {
    width,
    height,
    vStart,
    vEnd,
    hStart,
    hEnd,
  };
}

async function splitImage(inputPath) {
  const borders = await detectBorders(inputPath);
  const { width, height, vStart, vEnd, hStart, hEnd } = borders;

  const { name, ext } = parse(inputPath);
  const baseName = sanitizeBaseName(name);
  const outDir = join(CHATGPT_DIR, baseName);
  await mkdir(outDir, { recursive: true });

  const quadrants = [
    { left: 0, top: 0, width: vStart, height: hStart, file: "1.png" },
    { left: vEnd, top: 0, width: width - vEnd, height: hStart, file: "2.png" },
    { left: 0, top: hEnd, width: vStart, height: height - hEnd, file: "3.png" },
    { left: vEnd, top: hEnd, width: width - vEnd, height: height - hEnd, file: "4.png" },
  ];

  const pipeline = sharp(inputPath);
  const outPaths = [];

  for (const { left, top, width: w, height: h, file } of quadrants) {
    if (w <= 0 || h <= 0) continue;
    const outPath = join(outDir, file);
    await pipeline.clone().extract({ left, top, width: w, height: h }).toFile(outPath);
    outPaths.push(outPath);
  }

  return { groupName: baseName, outDir, outPaths, borders };
}

async function main() {
  const allFiles = await readdir(CHATGPT_DIR, { withFileTypes: true });
  const files = allFiles
    .filter((f) => f.isFile() && f.name.toLowerCase().endsWith(".png"))
    .filter((f) => !f.name.match(/-[1-4]\.png$/) && f.name !== "1.png" && f.name !== "2.png" && f.name !== "3.png" && f.name !== "4.png")
    .map((f) => f.name);

  const dirs = allFiles.filter((d) => d.isDirectory()).map((d) => d.name);
  const existingGroups = new Set(dirs);

  if (files.length === 0) {
    console.log("No unsplit PNG files found.");
    return;
  }

  console.log(`Splitting ${files.length} image(s); white borders will be excluded.\n`);

  for (const file of files) {
    const inputPath = join(CHATGPT_DIR, file);
    const { groupName, outDir, outPaths, borders } = await splitImage(inputPath);
    const relDir = outDir.replace(CHATGPT_DIR, "").replace(/^[/\\]/, "");
    console.log(`  ${file}`);
    console.log(`    → group: "${groupName}" (folder: ${relDir})`);
    console.log(`    → borders: vertical ${borders.vStart}–${borders.vEnd}px, horizontal ${borders.hStart}–${borders.hEnd}px`);
    console.log(`    → ${outPaths.map((p) => p.split(/[/\\]/).pop()).join(", ")}`);
    console.log("");
  }

  console.log("Done. Each group is in its own folder with 1.png, 2.png, 3.png, 4.png.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
