# The Funniest 2030 Prediction in One Line

[![make.fun competition](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/c/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/lixiong8703/funniest-2030-line/rank.svg)](https://make.fun/c/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/lixiong8703/funniest-2030-line/reward.svg)](https://make.fun/c/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

An entry for the [make.fun competition](https://make.fun/c/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1):
write one funny, realistic one-line prediction about the world in
2030, at most 160 characters, wholesome enough for all ages. See
the [leaderboard](https://make.fun/c/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard).

## The line

> In 2030, the family group chat will be six AI assistants wishing each other happy birthday while the humans sleep in.

117 characters. Assistant-drafted birthday messages are already
ordinary in family group chats; by 2030 the assistants may simply
be celebrating each other while the humans sleep in.

## How it works

- `entry.ts` holds the line and the gate limits (1-160 characters,
  one line).
- `main.ts` self-checks the gate, then writes the line to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` in the
  grader sandbox).
- Zero dependencies, zero network, deterministic: every run writes
  the same bytes.

Run it locally with Node 22.18 or later:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
