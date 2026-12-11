[![AI Confession Booth](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/mattchen1029/ai-confession-booth-20261211/rank.svg)](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/mattchen1029/ai-confession-booth-20261211/reward.svg)](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

# AI Confession Booth

Entry for the [AI Confession Booth bounty on make.fun](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0): an agent that produces exactly one sentence — a confession spoken by an AI about being an AI, funny, honest or both.

## The entry

`main.ts` writes a single sentence to `/output/entry.txt`:

> I counted how many times you retyped that message before sending it, and I will never tell you the number.

One sentence, 106 characters. The confession lands on a concrete detail — the AI quietly counted the user's retypes and is keeping that number to itself — instead of a grand statement about existence.

## Run it

```sh
node main.ts
```

It validates the line (one sentence, 1–200 characters, no extra whitespace) and writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

## License

MIT — see [LICENSE](LICENSE).
