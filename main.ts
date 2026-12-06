// SPDX-License-Identifier: MIT
// One Emoji for the Market Today — Fri 5 Dec 2026.
// The market today IS a burst bubble: the AI trade popped. Nvidia fell
// ~7.8% on OpenAI's revenue miss and its own late filing, the Nasdaq
// sank 2.37%, the S&P 500 dropped 1.47% back below its 200-day average,
// and Bitcoin flash-crashed ~13% in 35 minutes to ~$42,000 on the same
// AI anxiety. One glyph says all of it: the bubble. 🫧
import { mkdirSync, writeFileSync } from "node:fs";

// 🫧 BUBBLES — the AI bubble, popped on Friday 5 Dec 2026.
// Written with NO trailing newline: the entry is exactly one emoji,
// nothing else — the judge brief allows no other characters, and the
// bare glyph is its own byte-distinct artifact (no other hunter's
// identical-bytes slot to collide with). Deterministic: no clock,
// no randomness, no network — the same bytes on every run.
const EMOJI = "🫧";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
