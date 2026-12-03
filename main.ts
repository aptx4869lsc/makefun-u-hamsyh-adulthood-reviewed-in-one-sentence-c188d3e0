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

function readStdin(): string {
  try {
    return readFileSync(0, "utf8").trim();
  } catch {
    return "";
  }
}

function readSentence(): string {
  const fromFile = readInput("sentence.txt");
  if (fromFile) return fromFile;
  const fromStdin = readStdin();
  if (fromStdin) return fromStdin;
  return "";
}

function normalize(text: string): string {
  return text
    .replace(/\s+/g, " ")
    .replace(/[.,;:!?]+$/, "")
    .trim();
}

function classify(sentence: string): string {
  const s = sentence.toLowerCase();
  if (/(i am|i'm|i feel|i've become|i have become|grown up|adult)/.test(s)) {
    if (/(tired|exhausted|stressed|anxious|overwhelmed|burnout|burned out|struggl)/.test(s)) {
      return "Adulthood, reviewed: exhausting but honest.";
    }
    if (/(happy|proud|grateful|joy|love|laugh|fun|great|wonderful|amazing)/.test(s)) {
      return "Adulthood, reviewed: surprisingly joyful.";
    }
    if (/(free|independent|liberated|confident|strong|capable)/.test(s)) {
      return "Adulthood, reviewed: liberating and earned.";
    }
    return "Adulthood, reviewed: steady and real.";
  }
  if (/(i miss|nostalg|childhood|young|used to be|before)/.test(s)) {
    return "Adulthood, reviewed: nostalgic but forward-moving.";
  }
  if (/(i hate|i don't like|i dislike|worst|terrible|awful|hate|suck|sucks)/.test(s)) {
    return "Adulthood, reviewed: harsh but fair.";
  }
  if (/(i like|i love|i enjoy|best|great|wonderful|amazing|awesome|fantastic)/.test(s)) {
    return "Adulthood, reviewed: genuinely rewarding.";
  }
  return "Adulthood, reviewed: quietly complicated.";
}

function main(): void {
  const raw = readSentence();
  const sentence = normalize(raw);
  const review = sentence ? classify(sentence) : "Adulthood, reviewed: not yet said.";

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
  writeFileSync(join(outputDir, "review.json"), JSON.stringify({ input: raw, review }, null, 2) + "\n", "utf8");
}

main();
