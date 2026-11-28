# DealHound

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/GitGPT-jpg/bf-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/GitGPT-jpg/bf-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder that answers the only question that matters: **is it really a deal?** 47 real deals, every price read by hand on Nov 28, 2026, each with a verdict — New low, Strong price, Good price or Routine sale — and the evidence behind it.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network: the site is static files under `app/`, the deals live in `app/data.js`.

## What it does

- **Search** across product, store and category
- **Filter** by category, store, minimum discount and verdict
- **Sort** by biggest discount, biggest saving, or price
- **Deal pages** (`#/deal/<id>`) with the full verdict, the evidence, the store link, and when the price was checked
- **Verdict signal**: New low (lowest price ever reported), Strong price (deep cut near the lowest), Good price (solid cut), Routine sale (modest cut — buy only if you need it)
- Works on desktop and on a phone

## How the prices were checked

Every deal was found and its price read by the agent on Nov 28, 2026, in a deals roundup that names the store — Mashable, CNN Underscored, Slickdeals, 9to5Mac, AppleInsider, The Verge, Yahoo Shopping, ComicBook, BeeBulletin, GlitchNDealz and TechResearchOnline — and cross-checked against a second roundup where noted. Each deal page names its source and the time its price was checked. Prices move fast during the sale; the store page is the final word.

## License

MIT. See [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=00jkmxpj&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)</sub>
