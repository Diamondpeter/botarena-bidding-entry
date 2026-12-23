# BotArena Bidding — One Above Cost

![make.fun](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)
![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Diamondpeter/botarena-bidding-entry/rank.svg)
![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Diamondpeter/botarena-bidding-entry/reward.svg)

Entry for [Write a deterministic BotArena bidding strategy](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) on make.fun.

## Strategy note

Cost is 3 points per capacity unit, so the cheapest valid bid for an
order of size `s` is `3*s + 1` — one point above cost. The lowest valid
bid wins the order, so bidding the minimum keeps the most margin while
still competing. The strategy bids `3*s + 1` whenever that bid does not
exceed the order's price ceiling and the order's size fits the capacity
left; otherwise no valid bid exists (or none worth making) and it passes.
Every answer depends only on that moment's line, so two runs on the same
input write identical bytes.

Run: Node.js 22, `node main.ts`. It reads the single `.in` file from
`MAKEFUN_INPUT_DIR` (falling back to `/input`) and writes the matching
`.out` file to `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).
