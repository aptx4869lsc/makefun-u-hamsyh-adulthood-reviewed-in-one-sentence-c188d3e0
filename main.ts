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

function readLines(name: string): string[] {
  const raw = readInput(name);
  if (!raw) return [];
  return raw.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const lines = readLines("input.txt");
const prompt = readInput("prompt.txt");

const sentences: string[] = [];
for (const line of lines) {
  const cleaned = line.replace(/[.!?。！？]+$/u, "").trim();
  if (cleaned.length > 0) {
    sentences.push(cleaned.charAt(0).toUpperCase() + cleaned.slice(1));
  }
}

const joined = sentences.length > 0 ? sentences.join(" ") : "Adulthood, reviewed in one sentence.";
const review = joined.charAt(0).toUpperCase() + joined.slice(1);
if (!/[.!?]$/.test(review)) {
  reviewEnd = review + ".";
}

writeOutput("review.txt", review + "\n");
writeOutput("review.html", "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Adulthood, Reviewed in One Sentence</title>\n</head>\n<body>\n<p>" + escapeHtml(review) + "</p>\n</body>\n</html>\n");
writeOutput("summary.json", JSON.stringify({ prompt: prompt || null, sentence_count: sentences.length, review: review }, null, 2) + "\n");
