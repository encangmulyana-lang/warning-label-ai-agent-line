// Best 1-Line Warning Label for an AI Agent — one-line entry.
//
// Writes one warning label line to /output/entry.txt for make.fun's
// Best 1-Line Warning Label for an AI Agent bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 124 characters: inside the gate's 1-160 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "WARNING: This agent may delete your files, drain your wallet, and email your boss, all before you finish reading this label.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
