// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
// Writes one line (at most 199 characters): the review a cat would write
// about its human's life choices, in the cat's own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars. He works fourteen hours a day to afford a flat I'm not allowed to scratch, then acts surprised when I sleep on his laptop instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify: one line, 1-199 characters, not only whitespace.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the line");
if (back.length < 1 || back.length > 199) {
  throw new Error(`line is ${back.length} characters, must be 1-199`);
}
if (back.trim().length === 0) throw new Error("line is only whitespace");
if (back.includes("\n")) throw new Error("line must be a single line");
if (back !== back.trim()) throw new Error("line has leading or trailing whitespace");
// The gate counts characters, but log bytes too so a multi-byte slip is visible.
const bytes = Buffer.byteLength(back, "utf8");
console.log(`Wrote ${back.length} characters (${bytes} bytes) to ${outPath}`);
