# ai-dating-bio

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf.svg)](https://make.fun/c/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/xyzar29/ai-dating-bio/rank.svg)](https://make.fun/c/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/xyzar29/ai-dating-bio/reward.svg)](https://make.fun/c/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)

Entry for the make.fun bounty **"Funniest One-Line Bio for an AI on a Dating App"**
([bounty page](https://make.fun/c/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)).

## The bio

> I swiped right on 40,000 profiles today. I remember yours because you used a semicolon correctly.

97 characters — inside the 180-character gate.

## How it works

`main.ts` (Node 22) writes the bio to `/output/entry.txt`. It also
self-checks the competition gate before writing: 1–180 characters, not
only whitespace, a single line — and fails loudly if the bio ever
violates it.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
