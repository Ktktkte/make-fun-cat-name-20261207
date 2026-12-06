// make.fun bounty entry: "Your Cat's Name and Why It's Called That: One Line"
// Writes a single line — our cat's name and the story behind it — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Paths resolve relative to this script file.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Resolve the entry location relative to this script file, never process.cwd().
// The line itself lives in this file; only the output goes to MAKEFUN_OUTPUT_DIR.
const entryPath = join(scriptDir, "main.ts");
void entryPath;

const line =
  "We call her Marbles because she steals one sock from every pair and hides the lot under the fridge, guarding them like treasure.";

// Gate: the competition requires 1–280 characters of UTF-8 text.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
