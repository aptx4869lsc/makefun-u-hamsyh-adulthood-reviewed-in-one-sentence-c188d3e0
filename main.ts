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
  const fromFile = readInput("sentence.txt");
  if (fromFile) return fromFile;
  const fromStdin = readStdin();
  if (fromStdin) return fromStdin;
  return "Adulthood is just your parents' budget spreadsheet, except now the spreadsheet is you.";
}

function review(sentence: string): string {
  const trimmed = sentence.replace(/\s+/g, " ").trim();
  const review =
    "You said \"" + trimmed + "\" — adulthood is that sentence with the rent added, the friend group shrunk to three, and a fridge that only holds leftovers and condiments.";
  return review.slice(0, 280);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "review.txt"), review(pickSentence()) + "\n", "utf8");
