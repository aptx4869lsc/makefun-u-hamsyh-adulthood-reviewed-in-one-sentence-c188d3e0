import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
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
  const raw = readInput(name);
  if (!raw) return [];
  return raw.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
}

function readJson(name: string): any {
  const raw = readInput(name);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

function collectText(input: any): string {
  if (input == null) return "";
  if (typeof input === "string") return input;
  if (Array.isArray(input)) return input.map((x) => collectText(x)).join("\n");
  if (typeof input === "object") {
    const parts: string[] = [];
    for (const key of Object.keys(input)) {
      if (key === "text" || key === "content" || key === "value" || key === "sentence") {
        parts.push(String(collectText(input[key])));
      } else if (key === "messages") {
        parts.push(collectText(input[key]));
      }
    }
    return parts.join("\n");
  }
  return String(input);
}

function normalize(s: string): string {
  return s
    .replace(/\s+/g, " ")
    .replace(/[\u2018\u2019\u201a\u201b]/g, "'")
    .replace(/[\u201c\u201d\u201e\u201f]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .trim();
}

function pickSentence(raw: string): string {
  const text = normalize(raw);
  if (!text) return "";
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  for (const s of sentences) {
    const t = s.trim();
    if (t.length >= 20) return t;
  }
  return text;
}

function main(): void {
  const candidates: string[] = [];

  const direct = readInput("input.txt");
  if (direct) candidates.push(direct);

  const lines = readInputLines("input.txt");
  for (const line of lines) candidates.push(line);

  const json = readJson("input.json");
  if (json) {
    const text = collectText(json);
    if (text) candidates.push(text);
  }

  if (existsSync(inputDir)) {
    let entries: string[] = [];
    try {
      entries = readdirSync(inputDir);
    } catch {
      entries = [];
    }
    for (const name of entries) {
      const full = join(inputDir, name);
      try {
        if (statSync(full).isFile() && name !== "input.txt" && name !== "input.json") {
          const content = readFileSync(full, "utf8").trim();
          if (content) candidates.push(content);
        }
      } catch {
        // ignore unreadable files
      }
    }
  }

  let chosen = "";
  for (const c of candidates) {
    const sentence = pickSentence(c);
    if (sentence.length > chosen.length) chosen = sentence;
  }
  if (!chosen) chosen = "Adulthood is the long apprenticeship of paying bills you never agreed to.";

  writeOutput("result.txt", chosen + "\n");
}

main();
