// Funniest Cat Voicemail Greeting — make.fun entry.
// Writes one voicemail greeting, as recorded by a cat, to /output/entry.txt.
// Node 22, standard library only. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The greeting (118 characters, plain ASCII, one line, no trailing newline):
// A cat with a title, a box, and total ownership of the beep.
const ENTRY =
  "Hi, it's Chairman Meow. I'm in the box you bought me a bed for. Leave a message after the beep. The beep is also mine.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
