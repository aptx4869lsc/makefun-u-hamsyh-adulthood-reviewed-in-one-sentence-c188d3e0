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

function normalize(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

function readSentence(): string {
  const candidates = ["sentence.txt", "input.txt", "input", "sentence"];
  for (const name of candidates) {
    const text = readInput(name);
    if (text) return normalize(text);
  }
  return normalize(readStdin());
}

function splitSentences(text: string): string[] {
  return text
    .split(/\n+/)
    .map((line) => line.replace(/[.;:!?]+$/, "").trim())
    .filter((line) => line.length > 0);
}

function isAdultTheme(sentence: string): boolean {
  const lowered = sentence.toLowerCase();
  const markers = [
    "adult",
    "adulthood",
    "grown-up",
    "grown up",
    "responsib",
    "rent",
    "mortgage",
    "job",
    "career",
    "tax",
    "bill",
    "bills",
    "insurance",
    "commute",
    "boss",
    "deadline",
    "independent",
    "independent",
    "freedom",
    "maturity",
    "grown",
  ];
  return markers.some((marker) => lowered.includes(marker));
}

function pickReview(sentence: string): string {
  const themes = splitSentences(sentence);
  const joined = themes.join(" ");
  const adult = isAdultTheme(joined);

  if (themes.length === 0) {
    return "Nothing to review: the input held no sentence at all.";
  }

  if (themes.length > 1) {
    return adult
      ? "Adulthood, reviewed: a pile of obligations wearing the costume of a life."
      : "A crowded sentence, reviewed: too many ideas chasing one period.";
  }

  const words = themes[0].split(" ").length;

  if (words <= 4) {
    return adult
      ? "Adulthood, reviewed: a short sentence carrying a heavy load."
      : "A short sentence, reviewed: brief, clear, and already over.";
  }

  if (words <= 10) {
    return adult
      ? "Adulthood, reviewed: a tidy sentence that still cannot pay rent."
      : "A modest sentence, reviewed: it says one thing and mostly means it.";
  }

  return adult
    ? "Adulthood, reviewed: a long sentence about being tired in three places at once."
    : "A long sentence, reviewed: ambitious, winding, and in need of a period.";
}

function main(): void {
  const sentence = readSentence();
  const review = pickReview(sentence);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
  writeFileSync(join(outputDir, "sentence.txt"), sentence + "\n", "utf8");
}

main();
// revised in build pass 2: tightened output
