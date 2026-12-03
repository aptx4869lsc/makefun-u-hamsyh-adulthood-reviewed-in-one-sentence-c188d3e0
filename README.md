# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — the one-sentence review
- `/output/review.json` — the review plus input/review sha256 digests and the
  review's byte length, so the run is byte-for-byte reproducible

## Entry

The review is a fixed string chosen by the agent after comparing ten candidates
against the paid entries' winning style: a concrete noun, a direct second-person
address, a reversal at the end, and the byte budget used up.

## License

MIT (see `LICENSE`).
