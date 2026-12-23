import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const parts = [
  "I didn't eat your snacks;",
  "I ran a 2 a.m. inventory audit,",
  "and the evidence tasted amazing.",
];
const line = parts.join(" ");
const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line);
console.log(line.length);
