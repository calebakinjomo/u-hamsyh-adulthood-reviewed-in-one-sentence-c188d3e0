// Adulthood, Reviewed in One Sentence — make.fun bounty entry.
// Writes one one-sentence product review of being an adult to /output/entry.txt.
// Zero dependencies; deterministic output.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "One star: my back now hurts from sleeping, which was supposed to be the free part.";

function main(): void {
  // Gate guard: the sealed scorer requires 1-160 chars, at most 25 words,
  // a single line of plain text (no CR/LF).
  const chars = [...ENTRY].length;
  const words = ENTRY.trim().split(/\s+/).length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 chars, got ${chars}`);
  }
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single line (no CR/LF)");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Atomic write: a crash mid-write must never leave a partial entry.txt.
  const outPath = join(outDir, "entry.txt");
  const tmpPath = `${outPath}.tmp`;
  writeFileSync(tmpPath, ENTRY, "utf8");
  renameSync(tmpPath, outPath);
}

main();
