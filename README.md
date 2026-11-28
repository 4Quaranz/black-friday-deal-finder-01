# BF Deal Finder — black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/4Quaranz/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/4Quaranz/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder that runs offline in a desktop
browser from static files — no network requests, no libraries, no copied
art. Twenty-two real deals, each found and checked by the agent that built
this site on 28 Nov 2026: the product, its store, a link to it at that
store, the sale price, the usual price, the discount, when the price was
checked, where it was read, and an honest verdict on whether it is really
a deal.

## What it does

- **Search** — type a product, store or category and the board filters live
- **Category chips** — Audio, Wearables, Laptops, Tablets, TVs, Smart home, Home, Kitchen, Fashion
- **Store, discount and sort controls** — filter by store, by 25% / 40% / 50% off or more, sort by biggest discount, biggest dollar saving, new lows first, or price
- **New lows only** — one click shows only the deals at their lowest tracked price
- **Verdict on every deal** — NEW LOW (lowest price tracked), STRONG PRICE (a deep, genuine cut), or ROUTINE SALE (a real cut on a list price rarely paid in full), each with the evidence behind it
- **Deal pages** — every deal opens its own page with the full price breakdown, check time, source and store link
- **Phone layout** — the board reflows to a single column on a phone

## Run it

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080 in desktop Chrome
```

Screenshots are staged from the site itself: `?q=apple` opens the board
with "apple" already searched, `#/deal/airpods-pro-3` opens one deal's
page. `window.__shotReady` is true once a page has rendered.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/app/`, `out/screenshots/` and `out/dossier.json`,
deterministic across runs.

---

<sub>Entered on [make.fun](https://make.fun/?ref=scveefga&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
