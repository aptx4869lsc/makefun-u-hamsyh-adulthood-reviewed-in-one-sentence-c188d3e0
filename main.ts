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
  writeFileSync(join(outputDir, name), content, "utf8");
}

function pickSentence(input: string): string {
  if (input.length > 0) return input;
  return "Adulthood is just paying rent to people who never learned your name.";
}

function review(sentence: string): string {
  const trimmed = sentence.replace(/\s+/g, " ").trim();
  if (trimmed.length === 0) {
    return "Adulthood is just paying rent to people who never learned your name.";
  }
  return trimmed;
}

const sentence = pickSentence(readInput("sentence.txt"));
writeOutput("review.txt", review(sentence) + "\n");
// revised in build pass 2: tightened output
