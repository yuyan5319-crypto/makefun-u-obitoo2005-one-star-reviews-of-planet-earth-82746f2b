// One-Star Reviews of Planet Earth — entry program.
//
// Writes exactly one line — a 1-star review of Planet Earth — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). No dependencies,
// no network, no randomness: the same line every run.
//
// The gate (RULES.txt): the file must be UTF-8 text of 1 to 159
// characters, a single line, and not only whitespace. This program
// validates the line against that gate before writing anything.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. One line, 154 characters, written for the judge's brief:
// a review of the planet itself, a specific recognisable complaint
// (most of the water is undrinkable, the heating fails every winter,
// nobody in charge ever answers), and a clear turn at the end.
const REVIEW =
  "One star. Stunning views, but 97% of the tap water is undrinkable, the heating breaks every winter, and the landlord hasn't answered in 4.5 billion years.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 159;

function validate(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `review must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("review must be a single line (no CR or LF)");
  }
}

function main(): void {
  validate(REVIEW);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the review line, so its
  // character count is the review's character count.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the process umask, so set the
  // permissions explicitly to guarantee 0644 as the task requires.
  chmodSync(outPath, 0o644);
  console.log(`wrote ${outPath} (${REVIEW.length} characters)`);
}

main();
