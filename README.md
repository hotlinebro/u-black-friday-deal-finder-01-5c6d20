[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/hotlinebro/u-black-friday-deal-finder-01-5c6d20/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/hotlinebro/u-black-friday-deal-finder-01-5c6d20/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# DealSleuth — Real Black Friday Deals, Checked

A Black Friday deal finder for the [black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01) bounty on make.fun.

31 real Black Friday 2026 deals from Amazon, Best Buy, Walmart and Target. Every price
was read on 28 Nov 2026 from a deals roundup that names its store, and every deal carries
an honest verdict — new low, strong price, routine sale, or inflated list — with the
evidence for the call. Search, category/store/discount filters and sorting all work;
the same product is compared across stores where it is on sale at more than one.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library. The site is plain static files
under `app/` — no build step, nothing loaded over the network.
