# DealBeacon — Black Friday 2026 Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ariffforai/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ariffforai/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Entry for [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

DealBeacon is a static site of 18 real Black Friday 2026 deals, each checked by hand on Nov 27, 2026 at Amazon, Best Buy, Target and Walmart. Every deal shows its product, store, store link, sale price, usual price, discount, saving, the time its price was checked, the source that reported it, and an honest verdict — new low, strong price, or routine sale — with the evidence for it.

## What it does

- Search deals by product name, filter by category, store and minimum discount
- Sort by best discount, biggest saving, lowest price, or new lows first
- A detail page per deal (`#/deal/<id>`) with the verdict evidence and where else the same product is cheaper
- A phone layout alongside the desktop one

## Run it

Serve `app/` with any static server, e.g. `python3 -m http.server` inside `app/`, then open `http://localhost:8000`.

## Hand it in

`main.ts` (Node 22+, standard library only) validates every deal — store link, source, check time, prices that add up — copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page structure
- `app/styles.css` — the whole look, no external files
- `app/deals.js` — the 18 checked deals and their sources
- `app/finder.js` — rendering, search, filters, sorting, hash routes
- `screenshots/` — real renders of the site in a browser
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
