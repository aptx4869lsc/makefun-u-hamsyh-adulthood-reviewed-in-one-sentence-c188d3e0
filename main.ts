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

function readSentence(): string {
  return readInput("sentence.txt") || readInput("adulthood.txt") || readStdin();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function review(sentence: string): string {
  const text = sentence.trim();
  if (!text) {
    return "Nothing to review: the input sentence is empty.";
  }

  const words = text.split(/\s+/).filter(Boolean);
  const len = text.length;
  const first = words[0] ?? "";

  let verdict: string;
  if (/\b(drunk|sober|hangover|regret|night|bar|party)\b/i.test(text)) {
    verdict = "a cautionary tale of excess";
  } else if (/\b(rent|mortgage|bill|salary|tax|401|savings|budget)\b/i.test(text)) {
    verdict = "the arithmetic of grown-up life";
  } else if (/\b(love|date|marry|divorce|break|heart|ex)\b/i.test(text)) {
    verdict = "a romance with a compliance review";
  } else if (/\b(work|job|boss|meeting|deadline|promotion|career)\b/i.test(text)) {
    verdict = "a performance review with feelings";
  } else if (/\b(parent|mother|father|mom|dad|family|child|sibling)\b/i.test(text)) {
    verdict = "a family audit nobody asked for";
  } else if (/\b(health|doctor|gym|sleep|diet|exercise|anxiety)\b/i.test(text)) {
    verdict = "a wellness check with receipts";
  } else if (/\b(dream|hope|future|plan|goal|ambition)\b/i.test(text)) {
    verdict = "a vision statement under review";
  } else {
    verdict = "a quiet, ordinary slice of adulthood";
  }

  const tone = len > 120 ? "long-winded" : len < 20 ? "terse" : "measured";
  const opener = first ? `"${first}"` : "This sentence";

  return `${opener} reads as ${verdict} — ${tone}, and somehow still about being an adult.`;
}

function main(): void {
  const sentence = readSentence();
  const result = review(sentence);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "review.txt"), result + "\n", "utf8");
  writeFileSync(join(outputDir, "result.json"), JSON.stringify({ sentence, review: result }, null, 2) + "\n", "utf8");
}

main();
// revised in build pass 2: tightened output
