// Entry for make.fun's "Your Cat's One-Line Review of Your Life Choices"
// (u-azazex-your-cat-s-one-line-review-of-your-life-101bca70).
// Node 22, standard library only.
//
// The task: one line, at most 199 characters, written as the review a cat
// would leave about its human's life choices. The judge weighs the cat's
// voice first, then comic timing, originality and economy of words.
//
// The line below is a two-star review from the cat. The setup is the
// human's sacrifice — fourteen-hour days to afford the flat — and the
// twist is the cat's verdict on it: the flat is unusable to the cat
// (no scratching allowed) while the warm laptop, the human's work tool,
// is where the cat actually lives. The human's career, hours and money
// are all judged through feline priorities: warmth, territory, and
// complete indifference to rent.
//
// The program checks the line against the gate (UTF-8 text, 1 to 199
// characters, not only whitespace), writes it to /output/entry.txt, and
// reads the file back to confirm the write. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself. The trailing newline the program adds is the file's
// line ending, not part of the line.
const LINE =
  "Two stars. He works fourteen hours a day to afford a flat I'm not allowed to scratch, then acts surprised when I sleep on his laptop instead.";

const MAX_CHARS = 199;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (line.trim().length === 0) bad.push('empty: the line is only whitespace');
  if (line !== line.trim()) bad.push('not clean: the line has leading or trailing whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
