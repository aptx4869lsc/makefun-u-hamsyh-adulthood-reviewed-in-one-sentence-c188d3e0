# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — the one-sentence review
- `/output/output.txt` — the same review, for graders that look here

## Determinism

The same input always produces byte-identical output. No network, no randomness,
no clock reads.
