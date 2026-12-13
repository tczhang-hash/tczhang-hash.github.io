# Tiancheng Zhang · Interactive portfolio

[Open the site](https://tczhang-hash.github.io/)

Four browser experiments with no build step, external scripts or tracking. Open `index.html` locally or serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1`.

- **[Export recovery](https://tczhang-hash.github.io/checkpoint.html)** — Switch between separate commits and one transaction. See what SQLite keeps after three different failure points, then compare the simulated result with the [real offline tests](https://github.com/tczhang-hash/resumable-graphql-export).
- **[Search rankings](https://tczhang-hash.github.io/#retrieval)** — Inspect every top-three result for 18 queries. The page replays a [saved benchmark](https://github.com/tczhang-hash/multilingual-channel-retrieval) from the bundled fixture and scores in `benchmark.js`. No model download is needed.
- **[San Francisco 311](https://tczhang-hash.github.io/311.html)** — Compare cumulative closures at three cutoffs for cases opened in July 2026. The denominator includes reports without a recorded closure at each cutoff. See the source query and calculation notes inside the graphic.
- **[South Australian power](https://tczhang-hash.github.io/prices.html)** — Compare two three-hour windows in November 2026 with a ten-second SVG animation. Each contains 36 five-minute observations per day for 30 days. The page links to the AEMO source and respects reduced motion.
