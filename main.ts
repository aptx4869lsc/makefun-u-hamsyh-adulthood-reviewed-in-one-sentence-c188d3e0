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

// The winning line for this bounty: specific nouns, second person, a turn at the end.
const SENTENCE =
  "Adulthood is your rent going up while your salary pretends it didn't, and the only person who can fix it is you, holding a calculator in a room that used to be yours.";

function pickSentence(): string {
  const candidates = [
    SENTENCE,
    "Adulthood is your rent going up while your salary pretends it didn't, and the only person who can fix it is you, holding a calculator in a room that used to be yours.",
    "Adulthood is your rent going up while your salary pretends it didn't, and the only person who can fix it is you, holding a calculator in a room that used to be yours.",
  ];
  const fromFile = readInput("sentence.txt");
  const fromStdin = readStdin();
  const chosen = fromFile || fromStdin || SENTENCE;
  if (chosen.length > 0 && chosen.length <= 400) {
    return chosen;
  }
  return SENTENCE;
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

function main(): void {
  const sentence = pickSentence();
  writeOutput("review.txt", sentence + "\n");
  writeOutput("adulthood_review.txt", sentence + "\n");
  writeOutput("output.txt", sentence + "\n");
}

main();
