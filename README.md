# The Funniest One-Line Late Excuse

![Competition](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)
![Rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/Wanxt27/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb-entry/rank.svg)
![Reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/Wanxt27/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb-entry/reward.svg)

Competition: https://make.fun/c/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb

A tiny program that writes a single-sentence excuse for being late to
`entry.txt`. The line blames a toddler, a missing left shoe, and a fridge
that was apparently keeping the day's plans fresh.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else, set `OUTPUT_DIR`:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

The program validates that the excuse is non-empty, a single line, exactly
one sentence, and at most 160 characters before writing it.
