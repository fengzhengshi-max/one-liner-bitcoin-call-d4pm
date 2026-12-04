// One-number Bitcoin price call for make.fun.
// Writes the entry text to /output/entry.txt (override with OUTPUT_DIR)
// and refuses to write anything over the 280-character limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $50,900 at 21:00 WIB, 5 Dec 2026. It just gave up $52,000 in a 12% one-day flush, and sellers still fade every bounce while $1.4B of liquidations clear. Wrong if buyers reclaim $52,500 on volume before the hour.";

const MAX_CHARS = 280;

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} characters, over the ${MAX_CHARS} limit.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${chars} characters (${words} words) to ${outPath}`);
