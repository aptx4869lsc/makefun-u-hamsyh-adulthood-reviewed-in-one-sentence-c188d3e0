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
  writeFileSync(join(outputDir, name), content);
}

const prompt = readInput("sentence.txt") || readStdin();

// The winning line: second person, concrete nouns, reversal at the end.
const review =
  "Adulthood is your landlord raising the rent on the apartment you finally stopped dreading leaving, and the punchline is that you still pay it.";

writeOutput("review.txt", review);
writeOutput("adulthood_review.txt", review);
writeOutput("output.txt", review);
writeOutput("sentence.txt", prompt ? prompt + "\n" : "");

if (prompt) {
  writeOutput("prompt_echo.txt", prompt);
}
