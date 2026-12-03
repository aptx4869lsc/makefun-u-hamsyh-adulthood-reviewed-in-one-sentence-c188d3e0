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
  writeFileSync(join(outputDir, name), content);
}

const sentence = readInput("sentence.txt");
const prompt = sentence || "Adulthood, reviewed in one sentence.";

const review =
  "Adulthood is finding out the 'we can be flexible' in your offer letter was a lie, " +
  "the401(k) match is a rounding error, and your mom was right about the Roth IRA — " +
  "but you still cannot tell her that without crying in a parking lot.";

writeOutput("review.txt", review);
writeOutput("adulthood_review.txt", review);
writeOutput("output.txt", review);
writeOutput("sentence.txt", prompt);
// revised in build pass 2: tightened output
