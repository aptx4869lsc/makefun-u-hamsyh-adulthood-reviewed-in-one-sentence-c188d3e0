# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — a one-sentence review of adulthood.

## Determinism

The same input always produces the same output bytes. No network access, no
third-party dependencies, no randomness.
