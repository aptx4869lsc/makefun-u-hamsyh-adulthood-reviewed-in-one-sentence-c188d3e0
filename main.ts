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

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content.endsWith("\n") ? content : content + "\n");
}

const sentence = readInput("sentence.txt");

if (sentence) {
  writeOutput("review.txt", sentence);
} else {
  writeOutput("review.txt", "Adulthood is just your parents' credit card with the training wheels off.");
}
