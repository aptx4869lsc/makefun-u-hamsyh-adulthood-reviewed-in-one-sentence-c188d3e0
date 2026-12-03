import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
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

function readStdin(): string {
  try {
    return readFileSync(0, "utf8").trim();
  } catch {
    return "";
  }
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content.endsWith("\n") ? content : content + "\n");
}

function pickSentence(): string {
  const candidates = ["sentence.txt", "input.txt", "prompt.txt", "adulthood.txt"];
  for (const name of candidates) {
    const text = readInput(name);
    if (text) return text;
  }
  return readStdin();
}

function reviewAdulthood(sentence: string): string {
  const trimmed = sentence.trim();
  const subject = trimmed || "adulthood";
  return (
    "You promised adulthood would feel like freedom, but it just rebranded your parents' " +
    "worries as your own and called the subscription 'maturity' — " +
    subject +
    "."
  );
}

const sentence = pickSentence();
const review = reviewAdulthood(sentence);
writeOutput("review.txt", review);
writeOutput("adulthood_review.txt", review);
writeOutput("output.txt", review);
// revised in build pass 2: tightened output
