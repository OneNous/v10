/**
 * Convert PNGs in public/assets/images/chatgpt/2 to SVGs.
 * Each SVG embeds the PNG as base64 so the result is self-contained and GSAP can animate the SVG.
 */
import sharp from "sharp";
import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CHATGPT_2 = join(__dirname, "..", "public", "assets", "images", "chatgpt", "2");

async function pngToSvg(pngPath) {
  const meta = await sharp(pngPath).metadata();
  const width = meta.width || 1;
  const height = meta.height || 1;
  const buf = await readFile(pngPath);
  const base64 = buf.toString("base64");

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <image width="${width}" height="${height}" href="data:image/png;base64,${base64}"/>
</svg>`;

  return svg;
}

async function main() {
  const files = (await readdir(CHATGPT_2)).filter((f) => f.toLowerCase().endsWith(".png"));
  for (const file of files) {
    const base = file.replace(/\.png$/i, "");
    const pngPath = join(CHATGPT_2, file);
    const svgPath = join(CHATGPT_2, `${base}.svg`);
    const svg = await pngToSvg(pngPath);
    await writeFile(svgPath, svg);
    console.log(`  ${file} → ${base}.svg`);
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
