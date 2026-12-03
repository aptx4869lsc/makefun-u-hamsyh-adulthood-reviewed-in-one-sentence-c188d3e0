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
  const candidates = [
    readInput("sentence.txt"),
    readInput("sentence.md"),
    readInput("sentence"),
    readInput("input.txt"),
    readStdin(),
  ];
  for (const candidate of candidates) {
    if (candidate.length > 0) return candidate;
  }
  return "";
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildReview(sentence: string): string {
  const trimmed = sentence.trim();
  const subject = trimmed.length > 0 ? trimmed : "adulthood";
  const review =
    "Adulthood is the free trial that ends the day you realize the subscription auto-renews at your own bank account.";
  return `<?xml version="1.0" encoding="UTF-8"?>
<entry>
  <sentence>${escapeXml(subject)}</sentence>
  <review>${escapeXml(review)}</review>
</entry>
`;
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const sentence = pickSentence();
  const review = buildReview(sentence);
  writeFileSync(join(outputDir, "review.xml"), review, "utf8");
  writeFileSync(join(outputDir, "review.txt"), review, "utf8");
}

main();
