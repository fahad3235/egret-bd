# Egret BD — বক Field Guide for Bangladesh

An offline, bilingual (English / বাংলা) field guide to the egrets and herons — বক — of Bangladesh: the white ghosts of the haor, the paddy field and the pond edge.

**Live site:** https://fahad3235.github.io/egret-bd/

## Problem

Five white egrets, two big herons and two pond herons all get called "বক" — and telling a Little Egret from a Great Egret, or a কানিবক from its winter cousin, is exactly where beginners get stuck. This guide puts the bill-and-feet checks, sizes and habitats in one offline page that works at the edge of a haor with no signal.

## Features

- **Guide** — six fact cards: Banglapedia's five Bangladeshi egrets, the Little Egret's "golden slippers", the S-folded neck in flight, cattle-following, the pond heron's white-wing flash, and haor country.
- **Species** — nine searchable, filterable cards (Great, Intermediate, Little and Cattle Egrets; Grey and Purple Herons; Indian and Chinese Pond Herons; Black-crowned Night Heron) with English, বাংলা and scientific names, ID notes, and typical length/wingspan ranges with size bars.
- **Identify** — clue-based ranking helper (size, colour, bill, feet, habitat) with an honesty disclaimer; it ranks, it does not pretend to be a definitive ID.
- **Size tool** — enter an estimated length in cm and see which species' typical ranges fit, as a percentage of a Great Egret's maximum.
- **Sighting log** — validated localStorage log (real dates, no future dates, place required, count ≥ 1), totals, JSON export, strict JSON import, typed-`DELETE` erase. Ships empty; your data never leaves the browser.
- **Quiz** — eight bilingual questions with instant marking and a persisted best score.
- **EN / বাংলা toggle** persisted across visits, with Bengali digits in বাংলা mode. Zero network requests; fully offline; 390px mobile layout.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/logic.js` is shared between the browser and the Node test suite.

## Prerequisites

Any modern browser. Node.js 18+ only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/egret-bd.git
cd egret-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.mjs   # 50 unit tests over js/logic.js
node tests/smoke.mjs       # 34 headless-Chrome checks @1280px and @390px (needs the cached Playwright headless shell)
```

See `TEST_RESULTS.md` for the recorded results of this build.

## Environment

No environment variables, no API keys, no secrets. All state (language, log, quiz best) lives in `localStorage`.

## Deployment

Static site — GitHub Pages from `main` branch, root folder. Any static host works; there is nothing to build.

## Data & honesty notes

Facts checked 2026-12-18 against Banglapedia (five egret species in Bangladesh), IUCN/BirdLife listings (all nine species Least Concern globally), published field-guide size ranges, and a 2021–23 colonial-waterbird survey of northern Bangladesh (Cattle Egret most abundant, ~34% of birds counted). Sizes are **typical published ranges**, labelled as such in the UI — not measurements of individual birds. No prices, contacts or invented distribution detail.

## Limitations

- Nine common species only; the coastal Pacific Reef Egret and rarer bitterns are mentioned but not carded.
- The identification helper ranks by clues — pond herons in non-breeding plumage still need care.
- The sighting log is per-browser; use JSON export to move it.

## Status

Published and verified (MUSE Project Factory run #674, 2026-12-18). MIT-style reuse welcome; bird facts belong to their cited sources.
