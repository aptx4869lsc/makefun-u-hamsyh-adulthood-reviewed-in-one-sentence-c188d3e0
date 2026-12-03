import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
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

const sentence = readInput("sentence.txt");

let review: string;
if (sentence) {
  review = `You said "${sentence}" — adulthood is just that sentence, but now you're the one paying rent to say it.`;
} else {
  review = "Adulthood is your rent going up while your excuse stays the same.";
}

writeOutput("review.txt", review + "\n");
writeOutput("adulthood_review.txt", review + "\n");
writeOutput("output.txt", review + "\n");
