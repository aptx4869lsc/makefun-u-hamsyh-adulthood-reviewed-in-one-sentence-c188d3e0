# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — the one-sentence review
- `/output/review.json` — the input and the review, for traceability

The output is fully deterministic: the same input always produces the same
bytes.
