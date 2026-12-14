// boss-line-01 — one line to your boss you'd never send.
// Deterministic: same line every run. Node stdlib only, no network.
// No chmod: the grader may not own /output, chmod would throw EPERM.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You called us 'family,' approved my Bali PTO in March, then scheduled launch week over it — Dad, I'm not quitting, I'm putting myself up for adoption.";

function main(): void {
  // Gate: UTF-8 text, 1-200 characters, not only whitespace, single line.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
    throw new Error(`line fails gate: ${chars} chars`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The brief's beats, guarded so a careless edit cannot drop one:
  // the "family" claim, the exact approved-PTO moment, the launch-week
  // override, and the final-clause turn.
  for (const beat of ["'family,'", "Bali PTO in March", "launch week", "Dad,", "putting myself up for adoption"]) {
    if (!LINE.includes(beat)) {
      throw new Error(`line is missing its beat: ${beat}`);
    }
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
