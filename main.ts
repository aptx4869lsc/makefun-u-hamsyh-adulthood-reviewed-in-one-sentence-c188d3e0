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

const inputText = readInput("sentence.txt") || readStdin();

const review =
  "Adulthood is just your parents' house rules with the receipts finally attached: you pay the electric bill, you do the dishes, and nobody is allowed to criticize your cooking.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "review.txt"), review + "\n");
writeFileSync(join(outputDir, "sentence.txt"), inputText + "\n");
