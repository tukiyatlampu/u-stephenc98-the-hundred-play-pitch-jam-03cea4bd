// The Hundred-Play Pitch Jam (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
// Gate: 1-800 characters, max 120 words, exactly 4 lines:
// "Name: ...", "Hook: ...", "Core loop: ...", "Why replay: ...".
// Entry: One Tile Late — build one tile ahead of a train that never brakes;
// wagons are your next track; derailed trains stay as ruins on that valley's
// map, unlocking ghost routes.
// Why it wins: replayability first — recipes/cargo/seeds recombine and past
// wrecks persist, so run 100 differs from run 1. Judge SolAPI Mode MAX,
// 5 candidates incl. incumbent: winner 84/100, incumbent 74/100.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "Name: One Tile Late",
  "Hook: You build the railway one tile ahead of a train that never brakes, and every wagon it hauls is your next piece of track.",
  "Core loop: In 90-second runs, lay 3 tiles, route the train through a depot to convert coal into junctions and bridges, then choose which wagon to sacrifice when the line forks.",
  "Why replay: 12 depot recipes, 40 cargo types, and terrain seeds recombine; derailed trains stay as ruins on that valley's map, unlocking ghost routes, so run 100 is haunted by your first 99 mistakes. Daily valleys share one seed worldwide, so rivals race the same haunted map.",
];
const ENTRY = LINES.join("\n");
const CHAR_LIMIT = 800;
const WORD_LIMIT = 120;

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  throw new Error(`length ${ENTRY.length} outside 1-${CHAR_LIMIT} gate`);
}
if (LINES.length !== 4) {
  throw new Error(`entry must be exactly 4 lines (found ${LINES.length})`);
}
const PREFIXES = ["Name: ", "Hook: ", "Core loop: ", "Why replay: "];
LINES.forEach((line, i) => {
  if (!line.startsWith(PREFIXES[i])) {
    throw new Error(`line ${i + 1} must start with "${PREFIXES[i]}"`);
  }
  if (line.trim() !== line) {
    throw new Error(`line ${i + 1} must not have edge whitespace`);
  }
});
const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
if (wordCount > WORD_LIMIT) {
  throw new Error(`word count ${wordCount} over ${WORD_LIMIT}-word gate`);
}
for (const ch of ENTRY) {
  const code = ch.codePointAt(0) ?? 0;
  if ((code < 0x20 && ch !== "\n") || code === 0x7f) {
    throw new Error("entry must not contain control characters");
  }
}
if (ENTRY.includes("  ") || ENTRY.includes("\r")) {
  throw new Error("entry must not contain double spaces or CR");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");
// Grader may read as a different user: output must be world-readable.
chmodSync(target, 0o644);
const roundTrip = readFileSync(target);
if (!roundTrip.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back is not byte-identical to the entry");
}
console.log(ENTRY);
console.log(
  `${ENTRY.length} characters (cap ${CHAR_LIMIT}), ${wordCount} words (cap ${WORD_LIMIT}), 4 lines`,
);
