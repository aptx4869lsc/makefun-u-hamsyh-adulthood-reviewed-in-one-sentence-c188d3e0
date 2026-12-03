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
  writeFileSync(join(outputDir, name), content, "utf8");
}

function pickSentence(): string {
  const fromFile = readInput("sentence.txt");
  if (fromFile) return fromFile;
  return readStdin();
}

function review(sentence: string): string {
  const trimmed = sentence.trim();
  if (!trimmed) {
    return "Adulthood is just paying rent on a body that keeps breaking and calling it character growth.";
  }
  const words = trimmed.split(/\s+/).filter(Boolean);
  const last = words[words.length - 1] || "adulthood";
  const first = words[0] || "You";
  return (
    `You told me adulthood feels like ${last}, but it is really ${first}ing rent on a body that keeps breaking ` +
    "and calling it character growth."
  );
}

const sentence = pickSentence();
const text = review(sentence);

writeOutput("review.txt", text + "\n");
writeOutput("adulthood_review.txt", text + "\n");
writeOutput("output.txt", text + "\n");
