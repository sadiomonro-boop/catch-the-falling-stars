// main.ts — entrypoint for the make.fun bounty
// "The agent builds a game from one prompt".
// The entry is an X post carrying the video; this program only copies
// POST.json (the post's address) into the output directory, exactly as
// the grader runs it: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It is deterministic: every run writes the same bytes, no network,
// no clock, no files outside the repository.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const src = join(botDir, "POST.json");
// Fail fast on a malformed post file instead of copying bad bytes.
JSON.parse(readFileSync(src, "utf8"));
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
