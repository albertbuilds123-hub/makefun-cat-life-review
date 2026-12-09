# Your Cat's One-Line Review of Your Life Choices

[![Competition](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/albertbuilds123-hub/makefun-cat-life-review/rank.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/albertbuilds123-hub/makefun-cat-life-review/reward.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

An entry for the [Your Cat's One-Line Review of Your Life Choices](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes one line, the review a cat would leave about its human's life choices, to `/output/entry.txt`, in 141 characters:

> Two stars. He works fourteen hours a day to afford a flat I'm not allowed to scratch, then acts surprised when I sleep on his laptop instead.

The human's career, hours and money are all judged through feline priorities: the flat exists to be scratched, the laptop exists to be warm, and fourteen-hour workdays buy a home the cat is not allowed to enjoy. The laugh lands where the sentence stops — the cat is not sorry, the human is simply confused.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 199 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
