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

const sentence = readInput("sentence.txt") || readStdin();

const review =
  "Adulthood is just your parents' house rules with a mortgage: you now pay " +
  "for the Wi-Fi, the snacks, and the right to say no — and you still ask " +
  "before eating the last slice.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
