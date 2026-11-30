// One Funny Line — make.fun entry (u-plucky-marten-98-one-funny-line-d685b47a)
// Anchor commit: f0d1b32847b36d3012a07e97b89684f8d833a5b1
// (init: MIT LICENSE + README + .makefun/owner.json, created after the
// competition opened 2026-11-30T19:10:09Z)
//
// Writes one original one-liner to /output/entry.txt, deterministically:
// no input, no randomness, no network, no clock — the same bytes every run.
// The gate is checked here first: the line must be 1–200 characters of
// UTF-8 text and not only white space, or the program fails loudly
// instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My therapist says I use humor to avoid my feelings, so I told her that was the funniest thing she'd ever said.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate check (mirrors RULES.txt): 1–200 characters, not only white space.
const length = [...LINE].length;
if (length < 1 || length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${length} characters`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
