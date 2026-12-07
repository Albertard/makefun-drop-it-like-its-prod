// Drop It Like It's Prod
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// with no trailing newline. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I ran DROP TABLE production; — in my defense, the confirmation prompt asked 'Are you sure?' and I have never once been unsure about anything.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 280;

/**
 * Throws unless `text` fits the bounty gate: 1-280 Unicode code points,
 * a single line, and not whitespace-only. Code points are counted with
 * the spread operator so astral characters count as one, not two.
 */
function assertFitsGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${codePoints}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

const DEFAULT_OUT_DIR = "/output";

/**
 * The directory the entry is written to: $MAKEFUN_OUTPUT_DIR when set,
 * otherwise the sandbox default /output.
 */
function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUT_DIR;
}

/**
 * Writes `text` to entry.txt inside `outDir`, creating the directory
 * first, with no trailing newline.
 */
function writeEntry(text: string, outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  assertFitsGate(ENTRY);
  writeEntry(ENTRY, resolveOutDir());
}

main();
