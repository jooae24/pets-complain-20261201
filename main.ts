// Pets Complain: One Line, One Laugh (u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1).
// Writes the chosen one-line complaint a pet makes about its human to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out/entry.txt).
// Gate: UTF-8 text of 1 to 140 characters, exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You leave for 'five minutes' and come back smelling like other dogs. I counted every minute. All 347 of them.";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

const chars = [...ENTRY];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.length === 0) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (/walk|dinner|vacuum/i.test(ENTRY)) {
  throw new Error("the complaint must avoid the usual lines about walks, dinner and the vacuum");
}
if (!/dogs|human|minute/.test(ENTRY)) {
  throw new Error("the complaint must name the pet's own grievance about its human");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: written file differs from entry");
}
console.log(`OK: wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
console.log(`OK: verified round-trip, ${[...written].length} chars`);
