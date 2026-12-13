# Tiancheng Zhang · Interactive portfolio

[Open the site](https://tczhang-hash.github.io/)

One engineering case study and four browser experiments with no build step, external scripts or tracking. Open `index.html` locally or serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1`.

- **[From capture to delivery](https://tczhang-hash.github.io/pipeline.html)** — Inspect an upload comparison, move a frame across an action boundary and verify real byte ranges on a public file. The internal measurements are first-party summaries. The [independent checker](release_checks.py) recomputes their arithmetic, exercises negative cases and can test the public fixture. Use Python 3.9 or later. Run `python3 release_checks.py` offline or `python3 release_checks.py --live` for the three additional requests. If the fixture changes, review and update its length and the three pinned digests in both the page and checker.
- **[Export recovery](https://tczhang-hash.github.io/checkpoint.html)** — Switch between separate commits and one transaction. See what SQLite keeps after three different failure points, then compare the simulated result with the [real offline tests](https://github.com/tczhang-hash/resumable-graphql-export).
- **[Search rankings](https://tczhang-hash.github.io/#retrieval)** — Inspect every top-three result for 18 queries. The page replays a [saved benchmark](https://github.com/tczhang-hash/multilingual-channel-retrieval) from the bundled fixture and scores in `benchmark.js`. No model download is needed.
- **[San Francisco 311](https://tczhang-hash.github.io/311.html)** — Compare cumulative closures at three cutoffs for cases opened in July 2026. The denominator includes reports without a recorded closure at each cutoff. See the source query and calculation notes inside the graphic.
- **[South Australian power](https://tczhang-hash.github.io/prices.html)** — Compare two three-hour windows in November 2026 with a ten-second SVG animation. Each contains 36 five-minute observations per day for 30 days. The page links to the AEMO source and respects reduced motion.
