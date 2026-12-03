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

function readStdin(): Promise<string> {
  return new Promise((resolve) => {
    if (process.stdin.isTTY) {
      resolve("");
      return;
    }
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk: string) => { data += chunk; });
    process.stdin.on("end", () => { resolve(data.trim()); });
    process.stdin.on("error", () => { resolve(""); });
  });
}

function ensureDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

function normalize(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function buildReview(sentence: string): string {
  const clean = normalize(sentence);
  if (clean.length === 0) {
    return "No sentence was provided, so there is nothing to review.";
  }

  const words = clean.split(/\s+/).filter((w) => w.length > 0);
  const length = words.length;

  let tone: string;
  if (length < 5) {
    tone = "terse";
  } else if (length <= 20) {
    tone = "measured";
  } else {
    tone = "verbose";
  }

  const preview = clean.length > 48 ? clean.slice(0, 45) + "..." : clean;

  return (
    `This ${tone} sentence (${length} words) reads as a fair one-line review of adulthood: ` +
    `"${preview}" — it captures the idea that growing up is less a single arrival than a ` +
    `series of small, ordinary decisions reviewed one sentence at a time.`
  );
}

async function main(): Promise<void> {
  let sentence = readInput("sentence.txt");
  if (sentence.length === 0) {
    sentence = readInput("input.txt");
  }
  if (sentence.length === 0) {
    sentence = await readStdin();
  }

  const review = buildReview(sentence);

  ensureDir(outputDir);
  writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
  writeFileSync(join(outputDir, "review.json"), JSON.stringify({ sentence: sentence || null, review }, null, 2) + "\n", "utf8");
}

main().catch(() => {
  writeFileSync(join(outputDir, "review.txt"), "Unable to produce a review from the given input.\n", "utf8");
});
