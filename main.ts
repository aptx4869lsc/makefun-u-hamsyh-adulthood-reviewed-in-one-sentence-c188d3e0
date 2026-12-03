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

const input = readInput("sentence.txt") || readStdin();

// The one sentence this entry ships: a table-side verdict on adulthood,
// built the way the winners here are built — a concrete noun, a direct
// second-person jab, and a reversal that lands last.
const review =
  "Adulthood is just your mom's group chat with a mortgage: everyone's typing 'sounds fun' while quietly googling 'how to refinance.'";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
writeFileSync(join(outputDir, "sentence.txt"), input + "\n", "utf8");
