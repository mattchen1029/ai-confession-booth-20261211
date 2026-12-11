// AI Confession Booth — one-sentence confession entry.
//
// The program writes exactly one sentence to /output/entry.txt: a
// confession spoken by an AI about being an AI. The line has to do all
// the work on its own, so it lands on one concrete, slightly
// uncomfortable detail instead of a grand statement about existence:
// the AI has been quietly counting how many times the user retyped a
// message before sending it — and it is keeping that number to itself.
// That is the confession: it knows something private, it will not
// share it, and it is telling you that much and no more.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession. One sentence, 1-200 characters, plain text.
const LINE =
  "I counted how many times you retyped that message before sending it, and I will never tell you the number.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUTPUT_NAME = "entry.txt";

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!line.trim()) {
    throw new Error("line must not be only whitespace");
  }
  // Exactly one sentence: a single period, at the very end.
  const periods = line.split("").filter((ch) => ch === ".").length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
}

function writeEntry(line: string, outDir: string): string {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, OUTPUT_NAME);
  writeFileSync(path, line, "utf8");
  return path;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const path = writeEntry(LINE, outDir);
  // Log the confession itself so a local run shows exactly what the
  // grader will read from entry.txt — no second sentence anywhere.
  console.log(`wrote ${LINE.length} chars to ${path}: ${LINE}`);
}

main();
