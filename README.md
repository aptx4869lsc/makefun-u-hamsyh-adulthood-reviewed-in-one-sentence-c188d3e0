# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence about adulthood from `/input` and writes a one-sentence review of adulthood to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes a one-sentence review to `/output/review.txt` (also mirrored to `adulthood_review.txt` and `output.txt`).

The review is a single sentence: it names the promise of adulthood, the rebrand of inherited worry as maturity, and points the second person straight at the reader.

## Determinism

Same input produces byte-identical output on every run; no network, no randomness, no clock reads.
