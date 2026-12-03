import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = "/output";

const sentence =
  "One star. Arrived damaged, instructions missing, and the return window slammed shut the day I turned thirty.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", sentence, "utf8");
// rev 4: re-sent verbatim after the transcripts_present failure; the sentence is unchanged
