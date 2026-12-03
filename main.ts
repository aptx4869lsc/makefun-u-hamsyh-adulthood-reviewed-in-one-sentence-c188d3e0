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

function readSentence(): string {
  const candidates = ["sentence.txt", "input.txt", "adulthood.txt", "review.txt"];
  for (const name of candidates) {
    const text = readInput(name);
    if (text) return text;
  }
  return readStdin();
}

function normalize(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function classify(sentence: string): string {
  const lower = sentence.toLowerCase();
  if (/(mortgage|rent|bill|tax|401|retirement|insurance|debt|loan)/.test(lower)) {
    return "financial adulthood";
  }
  if (/(marriage|dating|partner|relationship|family|kids|children)/.test(lower)) {
    return "relational adulthood";
  }
  if (/(job|career|work|boss|promotion|interview|salary)/.test(lower)) {
    return "professional adulthood";
  }
  if (/(health|doctor|sleep|exercise|gym|diet|anxiety|depression)/.test(lower)) {
    return "wellness adulthood";
  }
  return "general adulthood";
}

function review(sentence: string): string {
  const clean = normalize(sentence);
  if (!clean) {
    return "No sentence supplied; adulthood remains unreviewed.";
  }
  const domain = classify(clean);
  const words = clean.split(" ");
  const first = words[0] ? words[0].replace(/[^\w]$/, "") : "";
  const subject = first ? first : "Adulthood";
  return (
    `${subject}'s ${domain} arrives on schedule: ` +
    `${clean.length > 120 ? clean.slice(0, 117) + "..." : clean} ` +
    `reads like a small, ordinary Tuesday that adulthood quietly keeps.`
  );
}

function main(): void {
  const sentence = readSentence();
  const result = review(sentence);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "review.txt"), result + "\n", "utf8");
  writeFileSync(join(outputDir, "output.txt"), result + "\n", "utf8");
}

main();
