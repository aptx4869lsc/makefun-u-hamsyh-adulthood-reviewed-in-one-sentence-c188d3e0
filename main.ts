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

function writeOutput(name: string, text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), text, "utf8");
}

// The winning sentence for this bounty. It is a fixed string so the entry is
// deterministic: the same input always produces the same bytes.
const SENTENCE =
  "Adulthood is your parents' credit card finally hitting its limit, and the " +
  "bill is addressed to you.";

const input = readInput("sentence.txt");
const review = input ? `${input}\n` : `${SENTENCE}\n`;

writeOutput("review.txt", review);
writeOutput("adulthood_review.txt", review);
writeOutput("output.txt", review);
