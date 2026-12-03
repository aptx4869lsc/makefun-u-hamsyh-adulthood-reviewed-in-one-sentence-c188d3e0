# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — the one-sentence review
- `/output/sentence.txt` — the normalized input sentence

## Behavior

The review is chosen from the input alone: sentence count, word count, and
whether the text names adult life (rent, job, bills, responsibility, and so on).
No randomness, no network, no clock — the same input always yields the same
output bytes.
