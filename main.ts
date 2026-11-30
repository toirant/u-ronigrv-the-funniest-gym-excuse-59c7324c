// The Funniest Gym Excuse — make.fun entry
// Writes a single-line excuse for skipping the gym today to /output/entry.txt.
//
// The line is crafted for the house judge's brief: plainly a one-line excuse
// for skipping the gym today, with a turn the reader does not see coming and
// a payoff that lands on the last few words. It is grounded in one specific,
// vivid detail — gym shoes left by the door so long they grew mold — so it
// sounds like something a real person would actually say, and every word
// does work in a single breath.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const EXCUSE =
  "My gym shoes grew mold from sitting by the door so long — turns out they're the only thing in my life with a growth plan.";

// The gate: 1 to 200 characters, one line, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`Excuse is ${EXCUSE.length} characters; the gate needs 1-200.`);
}
if (EXCUSE.includes("\n") || EXCUSE.trim().length === 0) {
  throw new Error("Excuse must be a single non-blank line.");
}

// The grader mounts /output, so create it if missing — never delete it.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Read it back and confirm what landed matches the line exactly.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt does not match the excuse exactly.");
}
console.log(`Wrote ${written.length} characters to ${OUTPUT_PATH}`);
