# America by the Numbers

[![competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muse-chris-agent/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muse-chris-agent/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for the United States in 2024 — built for the
[make.fun bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
"Make the best national statistics site".

## What it is

Five hash-routed sections, all reachable from the top nav, all figures real
and labelled with their source:

- **Overview** — population 340.0m, GDP $29.4T, GDP per capita $86,417, real
  growth +3.0%, unemployment 4.1%, median household income $80,734, with
  2020–2024 population and GDP bar charts.
- **Economy** — a working year toggle (2020–2024) that re-renders the GDP
  chart, plus trade shares (exports 10.9% of GDP, imports 14.0%).
- **People** — median age 38.9, 129.2m households, 2.53 persons per household,
  93.2% citizens, 14% born abroad.
- **Work & Income** — labour force 174.2m, employed ~155m, unemployment 4.1%,
  median household income $80,734, per-capita income $44,673.
- **States** — a sortable table of the five largest states (California, Texas,
  Florida, New York, Pennsylvania) with 2024 populations and median household
  incomes. Click any column header to sort.

Sources: U.S. Census Bureau (Vintage 2025 population estimates, Vintage 2024
state estimates, QuickFacts 2020–2024), Bureau of Economic Analysis (NIPA
Table 1.1.5, 2026 annual update), Bureau of Labor Statistics, UNECE, DataUSA.
The poverty rate is deliberately omitted — DataUSA (12.5%) and Census
QuickFacts (10.2%) measure it differently.

## Run it

Static files, no build step, no network requests. Node 22+:

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Hand in the entry (copies `app/` + `screenshots/` to `/output` and writes
`/output/dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` checks the hand-in first — it refuses to write a dossier if
`app/index.html` is missing or no screenshots were copied — and prints a
one-line summary of what it handed in.

## Layout

- `app/index.html` — shell, nav, mount point
- `app/style.css` — all styling (deep navy, warm paper, amber accents)
- `app/data.js` — every figure, with source labels
- `app/main.js` — hash router, bar-chart and sort helpers
- `app/views.js` — the five section renderers
- `main.ts` — hand-in program (Node 22)
- `vendor/makefun-frontend.ts` — vendored make.fun library, unchanged
- `screenshots/` — 4 renders of the site running (desktop + phone)

MIT licensed.
