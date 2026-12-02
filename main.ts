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

function readInputLines(name: string): string[] {
  const text = readInput(name);
  if (!text) return [];
  return text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function summarize(sentence: string): string {
  const text = sentence.trim().replace(/\s+/g, " ");
  if (!text) return "Adulthood, reviewed in one sentence: nothing to review.";
  return `Adulthood, reviewed in one sentence: ${text}`;
}

function main(): void {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    process.stdout.write(
      "Usage: node main.ts\n" +
        "Reads /input/sentence.txt (or stdin) and writes /output/review.json\n",
    );
    return;
  }

  let sentence = "";
  if (!process.stdin.isTTY) {
    sentence = readFileSync(0, "utf8").trim();
  }
  if (!sentence) {
    sentence = readInput("sentence.txt");
  }
  if (!sentence) {
    sentence = readInput("input.txt");
  }
  if (!sentence) {
    sentence = readInputLines("input.jsonl").join(" ");
  }

  const review = summarize(sentence);
  const payload = {
    review,
    sentence,
    chars: sentence.length,
    words: sentence ? sentence.split(/\s+/).length : 0,
  };

  writeOutput("review.json", JSON.stringify(payload, null, 2) + "\n");
  writeOutput("review.txt", review + "\n");
  writeOutput("review.xml", `<review>${escapeXml(review)}</review>\n`);

  process.stdout.write(review + "\n");
}

main();
