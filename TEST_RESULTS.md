# Test results — egret-bd (run #674, 2026-12-18)

- **Unit tests:** `node tests/run-tests.mjs` — **50/50 passed**
  (species data integrity, Bengali digits, search/filter, identification ranking,
  length checker, log validation incl. future-date and fractional-count rejection,
  totals, strict JSON import, quiz scoring).
- **Headless-Chrome smoke:** `node tests/smoke.mjs` — **34/34 passed** at 1280px and 390px
  (6 fact cards, 9 species cards, garzetta search = 1, heron filter = 2,
  ID helper picks Little Egret from white/black-bill/yellow-feet clues,
  104 cm = 100% of Great Egret max, 0 cm rejected, empty-place log rejected,
  log entry + totals, 8 quiz questions scored 8/8, বাংলা toggle + Bengali digits,
  no horizontal overflow, 0 page errors, 0 network requests).

No repair cycles needed.
