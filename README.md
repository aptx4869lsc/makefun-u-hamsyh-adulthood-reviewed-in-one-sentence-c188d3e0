# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.xml` — the sentence plus the one-sentence review
- `/output/review.txt` — the same content as plain text

The output is byte-for-byte deterministic for the same input.
