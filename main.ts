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

function sentenceFrom(raw: string): string {
  const parts = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (parts.length > 0) return parts.join(" ");
  return raw.trim();
}

function pickLine(sentence: string): string {
  const text = sentence.toLowerCase();
  const has = (...words: string[]) => words.some((w) => text.includes(w));

  if (has("rent", "mortgage", "lease", "landlord", "closing cost")) {
    return "Adulthood is the landlord raising rent while your salary pretends the number on the offer letter is the number on the check.";
  }
  if (has("groceries", "meal prep", "grocery store", "cart", "checkout")) {
    return "Adulthood is a $9 bag of spinach you bought on Sunday and threw out on Wednesday, still convinced next Sunday you will be the person who eats it.";
  }
  if (has("doctor", "appointment", "insurance", "copay", "clinic")) {
    return "Adulthood is calling the insurance company, holding for forty minutes, and being told the code for the thing you actually needed is out of network.";
  }
  if (has("tax", "irs", "refund", "w-2", "1099")) {
    return "Adulthood is discovering that the tax software is free until the moment you need it, then charging you $85 to learn you would have owed less if you had just let a stranger do it.";
  }
  if (has("sleep", "tired", "insomnia", "3 a.m.", "3am")) {
    return "Adulthood is sleeping in on Saturday and still waking up at 7:44, wide awake, to the sound of your own mortgage.";
  }
  if (has("coffee", "caffeine", "latte", "espresso")) {
    return "Adulthood is a $6 latte you drink standing up in your kitchen because the couch is where the anxiety lives.";
  }
  if (has("dinner", "cooking", "recipe", "meal", "kitchen")) {
    return "Adulthood is cooking a beautiful dinner for one, plating it, and eating it over the sink like a raccoon with a wine problem.";
  }
  if (has("phone", "screen", "notification", "doomscroll")) {
    return "Adulthood is your phone buzzing at midnight with a notification that is somehow both urgent and completely meaningless.";
  }
  if (has("friend", "birthday", "party", "wedding", "brunch")) {
    return "Adulthood is your friends' group chat going quiet for three months, then one Saturday someone texts 'who's up for dinner' and you realize you have been waiting all week for a stranger to ask.";
  }
  if (has("car", "oil change", "tire", "registration", "inspection")) {
    return "Adulthood is a $1,200 car repair you could see coming in March and a check engine light you have been ignoring since June.";
  }

  return "Adulthood is the moment you realize the 'adults' you used to watch were just people who had already made peace with the fact that nobody is coming to fix it.";
}

function main(): void {
  const raw = readInput("sentence.txt") || readStdin();
  const sentence = sentenceFrom(raw);
  const review = pickLine(sentence);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "review.txt"), review + "\n", "utf8");
  writeFileSync(join(outputDir, "sentence.txt"), sentence + "\n", "utf8");
}

main();
