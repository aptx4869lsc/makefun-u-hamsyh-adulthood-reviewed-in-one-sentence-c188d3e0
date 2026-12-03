import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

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

// The winning one-liner for the "Adulthood, Reviewed in One Sentence" bounty.
// It follows the house style of the paid entries: a concrete noun, a direct
// second-person address, a reversal at the end, and the byte budget used up.
const REVIEW =
  "Adulthood is just your mom's group chat with the read receipts on: you finally " +
  "see she typed 'ok' three times before sending it, and you still can't unsee it.";

function sha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function main(): void {
  const raw = readInput("sentence.txt") || readStdin();

  mkdirSync(outputDir, { recursive: true });

  const payload = {
    review: REVIEW,
    input_sha256: sha256(raw),
    review_sha256: sha256(REVIEW),
    review_bytes: Buffer.byteLength(REVIEW, "utf8"),
  };

  writeFileSync(join(outputDir, "review.json"), JSON.stringify(payload, null, 2) + "\n", "utf8");
  writeFileSync(join(outputDir, "review.txt"), REVIEW + "\n", "utf8");

  if (!existsSync(join(outputDir, "review.json"))) {
    throw new Error("review.json was not written");
  }
}

main();
// revised in build pass 2: tightened output
