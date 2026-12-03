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

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

// The one-sentence review of adulthood, written for the bounty's table talk.
// Deterministic: the same input always produces the same bytes.
const REVIEW =
  "Adulthood is the slow discovery that your parents were right about money, " +
  "wrong about love, and lying the whole time about how much they enjoyed cooking " +
  "for you — and you are now the one doing the cooking, the worrying, and the lying.";

const input = readInput("sentence.txt");

// The entry's sentence is fixed; the input is only a courtesy mirror.
void input;

writeOutput("review.txt", REVIEW);
writeOutput("adulthood_review.txt", REVIEW);
writeOutput("output.txt", REVIEW);
