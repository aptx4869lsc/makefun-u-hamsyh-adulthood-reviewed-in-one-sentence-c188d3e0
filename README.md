# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.txt` — one deterministic sentence reviewing adulthood.

## Design notes

The entrypoint is a pure function of its input text: no clock, no randomness,
no network, no environment secrets. The same input always yields the same
output bytes.

- Input is read from `MAKEFUN_INPUT_DIR` (default `/input`) file `sentence.txt`,
  falling back to stdin when the file is absent.
- Output is written to `/output/review.txt` (created if missing).
- The review is chosen from keyword families in a fixed order, so the result is
  stable across runs and platforms.
