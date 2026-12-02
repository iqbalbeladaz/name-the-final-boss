import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one original final-boss name, and nothing else.
// "Ossuary" — a chamber of bones. Weighty spoken aloud, memorable,
// menacing without explaining itself, and not a blend of familiar
// fantasy or sci-fi name parts.
const NAME = "Ossuary";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Writing lives in its own helper so the entry text is produced in
// exactly one place: no stray writes, no trailing newline, and the
// caller decides only *where* the file goes.
function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

// The bounty caps the name at 60 characters and 1–3 words. Guard the
// entry at write time so an invalid name fails loudly instead of
// silently submitting a name the bounty would reject.
function validateName(text: string): void {
  const words = text.trim().split(/\s+/);
  if (text.length < 1 || text.length > 60) {
    throw new Error(`boss name must be 1-60 characters, got ${text.length}`);
  }
  if (words.length < 1 || words.length > 3) {
    throw new Error(`boss name must be 1-3 words, got ${words.length}`);
  }
}

validateName(NAME);
writeEntry(outDir, NAME);
