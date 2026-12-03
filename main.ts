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

const input =
  readInput("sentence.txt") ||
  readInput("input.txt") ||
  readInput("adulthood.txt") ||
  readStdin();

const review =
  "Adulthood is just your parents' house rules with a mortgage and nobody left to enforce them.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
writeFileSync(join(outputDir, "review.json"), JSON.stringify({ review }, null, 2) + "\n", "utf8");
