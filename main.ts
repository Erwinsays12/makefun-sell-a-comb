// Sell a Comb to a Bald Man in One Line — entry program.
//
// Writes a single sales line (at most 199 characters) to /output/entry.txt.
// The line sells something absurd to the person who needs it least: a fire
// extinguisher to a dragon. It is played dead straight as a real offer
// (product named, price given, reason to buy), and the laugh lands in the
// last few words — "put himself out" does double duty.
//
// Deterministic: no clock, no network, no randomness. The output is a fixed
// string, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fire extinguisher, $39.99 — for the dragon who has everything, except a way to put himself out.";

// Gate safety: the sealed scorer only accepts 1–199 characters. Fail loudly
// rather than ever writing an over-long line.
if ([...LINE].length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${[...LINE].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
