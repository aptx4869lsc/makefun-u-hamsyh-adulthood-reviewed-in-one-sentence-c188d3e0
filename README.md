# Adulthood, Reviewed in One Sentence

A deterministic entry point that reads a sentence from `/input` and writes a
one-sentence review to `/output`.

## Run

```bash
node main.ts
```

Reads `/input/sentence.txt` (or stdin) and writes:

- `/output/review.json`
- `/output/review.txt`
- `/output/review.xml`

No third-party dependencies; Node.js 22 built-ins only.
