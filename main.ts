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

const raw = readInput("input.txt") || readInput("prompt.txt") || readInput("text.txt");
const text = (raw || "").trim();

const sentence = text
  ? text.replace(/\s+/g, " ").slice(0, 280)
  : "Adulthood, reviewed in one sentence: a long lesson in trading the freedom you once wanted for the quiet, unglamorous responsibility of being the one who shows up.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "result.txt"), sentence + "\n");
writeFileSync(join(outputDir, "result.json"), JSON.stringify({ sentence }, null, 2) + "\n");

console.log(sentence);
