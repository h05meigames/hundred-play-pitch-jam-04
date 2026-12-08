// hundred-play-pitch-jam-04 — "The Hundred-Play Pitch Jam"
// A four-line game pitch, written as deterministic Node 22 stdlib-only code.
// No network, no randomness, no clock reads: the same run always writes the
// same bytes to $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output, or /output).
//
// Gate (official kit competition.yaml): entry.txt is UTF-8 text, 1-800
// characters, at most 120 words, EXACTLY 4 non-empty lines (Name / Hook,
// one sentence / Core loop, the first 30 seconds / Why replay), no URL.
// Judged on replayability first, then originality, clarity, buildability.
//
// --- v1 DRAFT (tested 2026-12-08, then revised — see v2 note below) ---
//   The Lift Operator
//   You run the last hand-cranked lift in a tower where every floor is a
//   different century, and every passenger is late for their own moment in
//   history.
//   The doors sigh open, a passenger in a powdered wig asks for 1889, and
//   you crank the wheel — up past the jazz age or down to the steam fair —
//   while the lift groans and the floor numbers spin.
//   Each shift shuffles the tower into new floors and passengers, and every
//   rider you deliver on time tips you a coin from their century — collect
//   all twelve and the tower finally tells you whose lift it really is.
//
// --- v2 REVISION (separate edit after the v1 test; defects found in v1) ---
//   (1) CORE LOOP (criterion 4): v1's first-30-seconds beat had atmosphere
//       but no decision — "up past the jazz age or down to the steam fair"
//       is flavour, not a choice, and nothing is at stake: no deadline, no
//       cost, no consequence for cranking the wrong way. v2 puts a real
//       choice in the opening beat (take the second rider now, or crank
//       straight up and let his patience run out) and adds an in-world
//       deadline (the doors closing), so a reader can picture the exact
//       decision and its pressure.
//   (2) HOOK (criterion 4): unchanged — one sentence, names the setting
//       (tower of centuries), the job (hand-cranked lift), and the twist
//       (passengers late for their own moment in history).
//   (3) REPLAY (criterion 1): unchanged — a shuffled tower each shift plus
//       the twelve-coin collection and the tower's secret already name what
//       changes between runs and what pulls the player back.
//
// The pitch is deliberately different from the three earlier entries for
// this bounty: -01 "Secondhand Spells" (magic pawn shop, selling spells,
// pricing and bless/curse payoffs), -02 "Last Bus to Nowhere" (ghost bus, a
// town that resets at midnight, memories as fares), and -03 "Squirrel
// Heist" (stealth-action animal heist, deck of yards, trick unlock ladder).
// This one is a time-travel service job in a tower of centuries: no shop,
// no ghosts, no night reset, no currency-as-memory, no animal, no deck.
// The replay mechanism is a shuffled tower plus a twelve-coin collection
// with a mystery payoff, not a shop curse, a memory deck, or a trick ladder.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH_LINES = [
  "The Lift Operator",
  "You run the last hand-cranked lift in a tower where every floor is a different century, and every passenger is late for their own moment in history.",
  "The doors sigh open, a passenger in a powdered wig asks for 1889, but the lift holds one more rider — take the sailor waiting for 1969 now, or crank straight up and let his patience run out before the doors close.",
  "Each shift shuffles the tower into new floors and passengers, and every rider you deliver on time tips you a coin from their century — collect all twelve and the tower finally tells you whose lift it really is.",
];

const ENTRY_TEXT = PITCH_LINES.join("\n");

function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function selfCheck(text) {
  const problems = [];
  if (!text || !text.trim()) problems.push("entry is empty");
  if (text.length < 1 || text.length > 800) {
    problems.push(`character count ${text.length} outside 1-800`);
  }
  const words = countWords(text);
  if (words > 120) problems.push(`word count ${words} exceeds 120`);
  const lines = text.split("\n");
  if (lines.length !== 4) problems.push(`expected exactly 4 lines, got ${lines.length}`);
  lines.forEach((line, i) => {
    if (!line.trim()) problems.push(`line ${i + 1} is empty`);
  });
  if (/https?:\/\/|www\./i.test(text)) problems.push("entry contains a URL");
  if (problems.length) {
    throw new Error(`gate failed: ${problems.join("; ")}`);
  }
  return { chars: text.length, words, lines: lines.length };
}

function outputDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    const local = resolve(here, "output");
    mkdirSync(local, { recursive: true });
    return local;
  } catch {
    return "/output";
  }
}

const stats = selfCheck(ENTRY_TEXT);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
console.log(
  `wrote entry.txt: ${stats.chars} chars, ${stats.words} words, ${stats.lines} lines -> ${dir}`,
);
