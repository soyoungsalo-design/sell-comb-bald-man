// Sell a Comb to a Bald Man in One Line
// make.fun entry — u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// Writes exactly one sales line to /output/entry.txt (MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no network, no clock, no randomness — the same
// bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$5, lifetime guarantee: if your hair ever comes back, we'll refund every cent — we've run the numbers, you're safe.";

// The guarantee is the joke: the seller bets the hair never returns,
// so the pitch sounds fully confident while selling the impossible.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
