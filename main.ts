// What Your Phone Battery Really Thinks of You Wins
// A single deadpan verdict from a battery spending its last 3%.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3% left: you set five alarms, snoozed all five, then blamed the morning for ambushing you.";

const MAX_CHARACTERS = 200;
const MAX_WORDS = 25;

function validate(line: string): { characters: number; words: number } {
  const characters = [...line].length;
  const words = line.split(/\s+/).filter(Boolean).length;

  if (characters < 1 || characters > MAX_CHARACTERS) {
    throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${characters}`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be one line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/\t| {2}/.test(line)) {
    throw new Error("entry must use single spaces only");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }

  return { characters, words };
}

function main(): void {
  const { characters, words } = validate(ENTRY);
  const outputDir =
    process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, `${ENTRY}\n`, "utf8");
  console.log(`wrote ${outputPath} (${characters} characters, ${words} words)`);
}

main();
