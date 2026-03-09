/**
 * Reorganize chatgpt split images: put all 1s in folder "1", all 2s in "2", etc.
 * Each file is named by its group (e.g. 1/50corrosioncopper.png) so groups stay identifiable.
 */
import { readdir, mkdir, rename, rmdir } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CHATGPT_DIR = join(__dirname, "..", "public", "assets", "images", "chatgpt");

async function main() {
  const entries = await readdir(CHATGPT_DIR, { withFileTypes: true });
  const groupDirs = entries.filter((e) => e.isDirectory() && e.name !== "1" && e.name !== "2" && e.name !== "3" && e.name !== "4");

  for (const part of ["1", "2", "3", "4"]) {
    const partDir = join(CHATGPT_DIR, part);
    await mkdir(partDir, { recursive: true });
  }

  for (const dir of groupDirs) {
    const groupName = dir.name;
    const groupPath = join(CHATGPT_DIR, groupName);

    for (const part of ["1", "2", "3", "4"]) {
      const src = join(groupPath, `${part}.png`);
      const dest = join(CHATGPT_DIR, part, `${groupName}.png`);
      try {
        await rename(src, dest);
        console.log(`  ${groupName}/${part}.png → ${part}/${groupName}.png`);
      } catch (err) {
        if (err.code === "ENOENT") {
          console.warn(`  (skip ${groupName}/${part}.png - not found)`);
        } else throw err;
      }
    }

    try {
      await rmdir(groupPath);
      console.log(`  removed empty folder: ${groupName}`);
    } catch (e) {
      // might not be empty or already gone
    }
  }

  console.log("\nDone. Layout: chatgpt/1/, chatgpt/2/, chatgpt/3/, chatgpt/4/ each with one PNG per original group.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
