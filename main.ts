// make.fun entry: "Late Line, Big Laugh" (u-adzinsyariif-late-line-big-laugh-5cda898d)
// One short line: the funniest excuse for being late to work.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// validating the gate: UTF-8 text, 1-140 characters, single line, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I got stuck in the elevator with a magician who refused to open the doors until everyone had picked a card.";
// The line is deliberately concrete and straight-faced: a real excuse a boss
// might actually hear, with the twist (a magician holding the doors hostage
// over a card trick) landing inside the line itself — no traffic, no alarm.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = LINE.trim();

if (text.length < 1 || text.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${text.length}`);
}
if (/\n|\r/.test(text)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
