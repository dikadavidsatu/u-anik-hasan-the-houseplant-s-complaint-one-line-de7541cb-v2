// SPDX-License-Identifier: MIT
// The Houseplant's Complaint, One Line.
// A thirsty houseplant texts its owner after a week without water.
// This program writes that one line to /output/entry.txt, the file the
// program/v1 harness grades: one line, at most 20 words, 1-140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line, drafted and picked in this session. A deadpan accusation,
// not a cute plea: the plant was named, then forgotten, and after seven dry
// days its leaves are taking legal action. Strongest word lands last.
const LINE =
  "You named me Fern and then forgot I exist. Seven days dry, and my leaves are filing for emancipation.";

const OUTPUT = "/output/entry.txt";
const MAX_WORDS = 20;
const MAX_CHARS = 140;

const words = LINE.trim().split(/\s+/).length;
if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry line must be a single line");
}
if (words > MAX_WORDS) {
  throw new Error(`entry line has ${words} words, over the ${MAX_WORDS} limit`);
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line has ${LINE.length} characters, over the ${MAX_CHARS} limit`,
  );
}

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, LINE, "utf8");
console.log(LINE);
console.log(`(${words} words, ${LINE.length} characters, 1 line -> ${OUTPUT})`);
