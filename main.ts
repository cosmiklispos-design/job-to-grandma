import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Grandma, I'm a software engineer: I write recipes for very fast, very literal calculators, then get called at 3 a.m. when one burns dinner.";

let out = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  out = "output/entry.txt";
  writeFileSync(out, entry, "utf8");
}
console.log(`wrote ${out} (${[...entry].length} characters)`);
