// Best Excuse Wins — a program that writes one killer excuse for a missed
// deadline, in a single sentence, to /output/entry.txt.
//
// The line is fixed and deterministic: the same text on every run, so the
// grader's two executions agree byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: finished early, then "improved" it until it collapsed.
// Specific, sayable out loud, and the laugh lands on the sharp turn at the
// end — the report was done, and the polishing is what killed it.
const LINE: string =
  "I missed the deadline because I finished the report on Monday, then 'improved' it for four days until I no longer believed a word of it.";

// Outside the grader MAKEFUN_OUTPUT_DIR stands in for /output; inside the
// grader it is /output. Never hardcode the path.
const OUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });

// Gate: the entry must be 1 to 140 characters of UTF-8 text, not only
// whitespace. Fail loudly instead of handing the judge an invalid line.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`excuse is ${LINE.length} characters, outside the 1-140 gate`);
}

writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
// stdout carries exactly the entry text, byte-identical to entry.txt.
process.stdout.write(LINE);
