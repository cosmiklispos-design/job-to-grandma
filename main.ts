import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Grandma, I'm a software engineer: I write recipes for very fast, very literal calculators, then get called at 3 a.m. when one burns dinner.";

// Fail loudly before writing if a future edit breaks the one-line,
// 1-200 character gate, instead of silently producing an ineligible entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200 || /[\r\n]/.test(entry)) {
  throw new Error(`entry must be one line of 1-200 characters; got ${charCount}`);
}

let out = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  out = "output/entry.txt";
  writeFileSync(out, entry, "utf8");
}
console.log(`wrote ${out} (${charCount} characters)`);
