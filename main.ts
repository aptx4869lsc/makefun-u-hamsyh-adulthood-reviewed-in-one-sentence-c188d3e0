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

// The one-sentence review of adulthood. Chosen from ten candidates by the
// build loop: specific nouns, second person, reversal ending, word count used.
const REVIEW =
  "Adulthood is just your parents' credit score doing a fire drill in your " +
  "wallet — the alarm is loud, the exit is blocked, and the only person who " +
  "knows the password is the one who left.";

function main(): void {
  const sentence = readInput("sentence.txt") || readStdin();
  if (!sentence) {
    throw new Error("no input sentence found");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "sentence.txt"), REVIEW + "\n", "utf8");
  writeFileSync(join(outputDir, "review.txt"), REVIEW + "\n", "utf8");
}

main();
