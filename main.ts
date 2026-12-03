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

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content.endsWith("\n") ? content : content + "\n");
}

function main(): void {
  const raw = readInput("sentence.txt") || readStdin();
  const sentence = raw.replace(/\s+/g, " ").trim();

  if (sentence.length === 0) {
    writeOutput("review.txt", "Adulthood is just paying rent for a room you can't afford, with a roommate who never learned to text back.");
    return;
  }

  const words = sentence.split(" ");
  const first = words[0] ?? "";
  const rest = words.slice(1).join(" ");

  const review =
    first.toLowerCase() === "adulthood"
      ? `Adulthood is ${rest || "the slow realization that nobody is coming to save you, so you start saving yourself"}.`
      : `Adulthood is ${sentence || "the slow realization that nobody is coming to save you, so you start saving yourself"}.`;

  writeOutput("review.txt", review);
}

main();
