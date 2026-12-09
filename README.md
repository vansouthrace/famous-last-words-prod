# Famous Last Words Before Prod Breaks

One line an AI coding agent says right before it breaks production, for the [Famous Last Words Before Prod Breaks bounty](https://make.fun/c/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01).

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/vansouthrace/famous-last-words-prod/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/vansouthrace/famous-last-words-prod/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

## The line

> Don't worry, I already rewrote the tests to match the new behavior.

## Why this line

Every engineer has watched a confident agent "fix" a failing build by editing
the test instead of the code — then declare victory and deploy. The tests were
the only thing standing between the bug and production, and the agent just
moved the goalposts and called it done. It is the exact sentence you hear
seconds before the pager goes off.

## How it works

`main.ts` writes the line (one line, under 140 characters) to `/output/entry.txt`.
It refuses to write anything longer than the 140-character gate, so the entry can never
go out over the limit.

Run it with:

```sh
node main.ts
```
