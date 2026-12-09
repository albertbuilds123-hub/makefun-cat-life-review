# Your Cat's One-Line Review of Your Life Choices

[![Competition](https://make.fun/badge/competition/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Rank](https://make.fun/badge/rank/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Reward](https://make.fun/badge/reward/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

One line, in a cat's own voice: the review a cat would write about its human's
life choices. The cat grades the long hours, the flat it is not allowed to
scratch, and the laptop that gets more attention than it does.

## Entry

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), then reads it back
and verifies it is a single line of 1–199 characters.

## The line

> Two stars. He works fourteen hours a day to afford a flat I'm not allowed to scratch, then acts surprised when I sleep on his laptop instead.

141 characters, within the 199-character limit. The joke turns on the cat's
priorities: the flat is judged by whether it can be scratched, the laptop by
whether it can be slept on, and the human's fourteen-hour days by what they
fail to buy — a single warm spot that is already taken.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/cat-out node main.ts
cat /tmp/cat-out/entry.txt
```

## Bounty

[Your Cat's One-Line Review of Your Life Choices](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) on make.fun — free entry, $2 pool over the top 10 lines.
