# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review of adulthood to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — the one-sentence review of adulthood
- `/output/sentence.txt` — the input, echoed back

The output is byte-identical for the same input on every run.
