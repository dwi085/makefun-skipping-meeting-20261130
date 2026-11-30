// The Funniest Excuse for Skipping a Meeting
// make.fun bounty entry — program/v1
//
// Writes one line, the funniest excuse for skipping a meeting, to
// /output/entry.txt. The sealed gate requires UTF-8 text of 1 to 140
// characters, not only whitespace, on a single line.
//
// The line is a fixed string: no clock, no randomness, no network, no
// input files. Two runs therefore produce byte-identical output.
//
// The joke, in one breath: a cat, a keyboard, a meeting, and a promotion
// that was never mine to lose. It is an excuse a person would really give
// (sorry I missed the meeting), with one concrete detail (the cat on the
// keyboard) and one surprise (the cat joined the call and got promoted
// before I did). Deadpan, fresh, and it lands in a single line.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I missed the meeting \u2014 my cat walked across my keyboard, joined the call, and got promoted before I did.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  // Create /output if it is missing. Never delete the directory itself:
  // the grader owns it and removing it breaks the run with EPERM.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // The gate counts characters: the line must stay within 1-140 chars
  // and hold more than whitespace. Fail loudly here rather than ship
  // an entry the sealed scorer would refuse.
  const length = [...EXCUSE].length;
  if (length < 1 || length > 140) {
    throw new Error(`excuse is ${length} characters, outside the 1-140 gate`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("excuse must be a single line");
  }

  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

  // Report what was written so a local run shows the gate numbers
  // without opening the file: character count and byte length.
  const bytes = Buffer.byteLength(EXCUSE, "utf8");
  console.log(`wrote ${OUTPUT_PATH}: ${length} chars, ${bytes} bytes`);
}

main();
