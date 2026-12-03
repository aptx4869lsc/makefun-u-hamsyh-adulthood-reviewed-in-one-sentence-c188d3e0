# Adulthood, Reviewed in One Sentence

A deterministic entry point that writes a one-sentence review of adulthood to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) if present and writes a one-sentence review to `/output/review.txt`, mirrored to `adulthood_review.txt` and `output.txt`. The output is deterministic: the same input always produces the same bytes.
