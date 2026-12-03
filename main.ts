import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = "/output";

const sentence =
  "One star. Arrived damaged, instructions missing, and the return window slammed shut the day I turned thirty.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", sentence, "utf8");
// rev 5: re-sent verbatim; the sentence is unchanged and byte-identical across runs
