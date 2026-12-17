import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "I ate the last Christmas cookie to save it from going stale - you're welcome, Santa.";
writeFileSync(out + "/entry.txt", entry + "\n");
