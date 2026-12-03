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

function normalize(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .trim();
}

function lower(text: string): string {
  return text.toLowerCase();
}

function hasAny(text: string, words: string[]): boolean {
  return words.some((w) => text.includes(w));
}

function review(sentence: string): string {
  const s = normalize(sentence);
  if (!s) {
    return "Nothing to review: the input held no sentence, so adulthood stays unreviewed.";
  }

  const t = lower(s);

  if (hasAny(t, [
    "rent", "mortgage", "bills", "taxes", "401k", "401(k)", "insurance",
    "commute", "meeting", "deadline", "invoice", "salary", "paycheck",
    "budget", "debt", "subscription", "spreadsheet", "performance review",
    "hobby that pays", "side hustle", "netflix", "gym membership",
  ])) {
    return "Adulthood, reviewed: a tidy ledger of obligations that somehow still balances.";
  }

  if (hasAny(t, [
    "sleep", "tired", "exhausted", "coffee", "nap", "rest", "burnout",
    "insomnia", "alarm", "monday", "weekend", "recharge", "drained",
  ])) {
    return "Adulthood, reviewed: a long nap deferred until the calendar allows it.";
  }

  if (hasAny(t, [
    "love", "dating", "partner", "marriage", "wedding", "relationship",
    "breakup", "girlfriend", "boyfriend", "husband", "wife", "lonely",
    "date night", "text", "apologize", "apology",
  ])) {
    return "Adulthood, reviewed: a relationship that needs one honest sentence and a longer talk.";
  }

  if (hasAny(t, [
    "parent", "mom", "dad", "mother", "father", "family", "kids",
    "children", "sibling", "grandparent", "call home", "birthday",
  ])) {
    return "Adulthood, reviewed: a phone call home that says more than the words do.";
  }

  if (hasAny(t, [
    "health", "doctor", "dentist", "exercise", "workout", "diet",
    "anxiety", "therapy", "meditation", "wellness", "step count",
  ])) {
    return "Adulthood, reviewed: a body maintained like any other recurring subscription.";
  }

  if (hasAny(t, [
    "job", "career", "promotion", "boss", "coworker", "colleague",
    "interview", "resume", "cv", "office", "work", "project", "manager",
  ])) {
    return "Adulthood, reviewed: a career that rewards patience more than passion.";
  }

  if (hasAny(t, [
    "money", "savings", "invest", "retire", "retirement", "wealth",
    "compound", "portfolio", "net worth", "financial", "pension",
  ])) {
    return "Adulthood, reviewed: compound interest doing its quiet, patient work.";
  }

  if (hasAny(t, [
    "freedom", "choice", "responsible", "responsibility", "adult",
    "grow up", "grown up", "maturity", "independent", "autonomy",
  ])) {
    return "Adulthood, reviewed: freedom with a due date attached to every choice.";
  }

  if (hasAny(t, [
    "fun", "joy", "laugh", "party", "travel", "vacation", "hobby",
    "game", "concert", "beer", "wine", "dinner", "pizza", "ice cream",
  ])) {
    return "Adulthood, reviewed: joy still finds the schedule, just later in the evening.";
  }

  if (hasAny(t, [
    "fear", "worry", "stress", "overwhelm", "doubt", "scared", "panic",
    "uncertain", "lost", "confused", "tired of", "give up",
  ])) {
    return "Adulthood, reviewed: worry wearing the costume of a plan.";
  }

  if (hasAny(t, [
    "time", "fast", "slow", "years", "month", "week", "today",
    "tomorrow", "yesterday", "never", "always", "hours", "minutes",
  ])) {
    return "Adulthood, reviewed: time moving faster than the plans made for it.";
  }

  if (hasAny(t, [
    "i am", "i'm", "i feel", "i think", "i don't", "i can't",
    "me too", "myself", "my life",
  ])) {
    return "Adulthood, reviewed: a first-person sentence about a life still being written.";
  }

  if (s.length > 120) {
    return "Adulthood, reviewed: a long sentence that finally admits what the short one would not.";
  }

  return "Adulthood, reviewed: one honest sentence, which is already more than most days manage.";
}

function main(): void {
  const fromFile = readInput("sentence.txt");
  const fromStdin = readStdin();
  const sentence = fromFile || fromStdin;

  const result = review(sentence);

  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  writeFileSync(join(outputDir, "review.txt"), result + "\n", "utf8");
}

main();
