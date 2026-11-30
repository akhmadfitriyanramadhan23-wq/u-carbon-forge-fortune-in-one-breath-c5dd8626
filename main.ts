// Fortune in One Breath — writes one fortune-cookie line to /output/entry.txt.
// Node 22+, stdlib only, no network, no environment reads beyond the output dir.
// Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORTUNE =
  "A thousand lives flicker on your screen; yours is the one you look up to live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const charCount = [...FORTUNE].length; // code points, not UTF-16 units
if (charCount < 1 || charCount > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${charCount}`);
}
if (FORTUNE.trim().length === 0) {
  throw new Error("fortune must not be only whitespace");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");
console.log(`wrote ${charCount} chars to ${outPath}`);
