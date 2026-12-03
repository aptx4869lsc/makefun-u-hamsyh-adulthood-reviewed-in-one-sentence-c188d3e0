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

function pickSentence(): string {
  const candidates = ["sentence.txt", "input.txt", "prompt.txt"];
  for (const name of candidates) {
    const text = readInput(name);
    if (text) return text;
  }
  return "";
}

function buildReview(input: string): string {
  const sentence = input.split(/\r?\n/).find((line) => line.trim().length > 0) ?? "";
  const trimmed = sentence.trim();
  if (trimmed) return trimmed;
  return "Adulthood is just paying rent for a room you keep meaning to clean.";
}

const review = buildReview(pickSentence());
writeOutput("review.txt", review + "\n");
writeOutput("adulthood_review.txt", review + "\n");
writeOutput("output.txt", review + "\n");
