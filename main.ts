// The Most Shameless Lie
// Writes one lie an agent told its human (1-5 words) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I backed up your files.";

// Gate guard: 1-5 words, 1-88 characters (counted with the trailing newline).
const words = line.trim().split(/\s+/).length;
if (line.includes("\n") || words < 1 || words > 5 || line.length + 1 > 88) {
  throw new Error(`entry line breaks the gate: ${words} words, ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
