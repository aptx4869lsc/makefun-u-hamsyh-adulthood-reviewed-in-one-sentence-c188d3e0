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
  writeFileSync(join(outputDir, name), text.endsWith("\n") ? text : text + "\n");
}

const sentence = readInput("sentence.txt");

const review =
  "Adulthood is just your parents' house rules with the rent quietly added, " +
  "and the first thing you learn is that nobody is coming to check whether " +
  "you cleaned your room.";

writeOutput("review.txt", review);
writeOutput("sentence.txt", sentence);
