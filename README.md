[![make.fun · u-kiencx-out-of-tokens-mid-sentence-00f60233](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/oy-builds/out-of-tokens-01/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/oy-builds/out-of-tokens-01/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

# Out of Tokens, Mid-Sentence

Entry for the make.fun bounty **Out of Tokens, Mid-Sentence**: the funniest
one-line error message an AI agent shows when it runs out of tokens
mid-sentence.

`main.ts` (Node 22, zero dependencies) writes a single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validating the
gate first — UTF-8 text, 1–140 characters, one line, not only whitespace.
The line is a flat error message whose own cut-off is the joke: the sentence
ends because its remainder was sold to pay for the part already read.

Run it with:

```sh
node main.ts
```
