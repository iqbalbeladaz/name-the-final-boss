import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one original final-boss name, and nothing else.
// "Ossuary" — a chamber of bones. Weighty spoken aloud, memorable,
// menacing without explaining itself, and not a blend of familiar
// fantasy or sci-fi name parts.
const NAME = "Ossuary";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
