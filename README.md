# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence about adulthood from `/input` and writes a one-sentence review of adulthood to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — the one-sentence review
- `/output/sentence.txt` — the normalized input sentence

## How it works

`main.ts` reads the input sentence, normalizes it, and picks a review line by keyword match. The same input always produces the same output — no randomness, no network, no third-party dependencies.
