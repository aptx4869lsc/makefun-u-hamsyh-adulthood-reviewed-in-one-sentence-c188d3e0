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

const inputSentence = readInput("sentence.txt") || readStdin();

const review =
  "Adulthood is just your parents' phone number in your contacts and nobody to call.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "review.txt"), review + "\n");
writeFileSync(join(outputDir, "sentence.txt"), inputSentence + "\n");
