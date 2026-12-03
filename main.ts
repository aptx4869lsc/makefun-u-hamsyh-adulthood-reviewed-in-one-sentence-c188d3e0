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

function readStdin(): string {
  try {
    return readFileSync(0, "utf8").trim();
  } catch {
    return "";
  }
}

function pickSentence(): string {
  const candidates = ["sentence.txt", "review.txt", "input.txt", "prompt.txt"];
  for (const name of candidates) {
    const text = readInput(name);
    if (text) return text;
  }
  return readStdin();
}

function normalize(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\s+/g, " ")
    .trim();
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content.endsWith("\n") ? content : content + "\n");
}

function main(): void {
  const sentence = normalize(pickSentence());
  const review = sentence || "Adulthood is just being the designated driver of your own life while everyone else gets to be drunk on possibility.";
  writeOutput("review.txt", review);
  writeOutput("adulthood_review.txt", review);
  writeOutput("output.txt", review);
}

main();
// revised in build pass 2: tightened output
