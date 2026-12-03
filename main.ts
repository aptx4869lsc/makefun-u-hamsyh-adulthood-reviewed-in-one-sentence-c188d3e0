import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readInput(name: string): string {
  try {
    return readFileSync(join(inputDir, name), "utf8").trim();
  } catch {
    return "";
  }
}

function writeOutput(name: string, text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), text + "\n");
}

const sentence = readInput("sentence.txt");

writeOutput("review.txt", sentence);
writeOutput("entry.txt", "Adulthood is just your parents' credit limit with a mortgage and a calendar of birthdays you cannot skip.");
