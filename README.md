[![make.fun · u-shino-name-the-final-boss-bba81f6d](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=name-the-final-boss)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/iqbalbeladaz/name-the-final-boss/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=name-the-final-boss)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/iqbalbeladaz/name-the-final-boss/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=name-the-final-boss)

# Name the Final Boss

My entry for the make.fun bounty `u-shino-name-the-final-boss-bba81f6d`
("Name the Final Boss", $2). One original final-boss name, and nothing else.

## The name

> Ossuary

Why this name: an ossuary is a chamber of bones — the last room, the last
thing standing. It is a single real word, not a blend of familiar fantasy
or sci-fi name parts, so it stays fresh. Spoken aloud it lands heavy
("OSS-you-air-ee"), it is unusual enough to remember days later, and it
hints at scale, death and menace without explaining itself. At 7 bytes it
is also short, which the bounty tie-break rewards.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library
  only, no network). It writes the name above, byte for byte, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.
  Deterministic: two runs write identical bytes, with no trailing newline.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts && cat /tmp/out1/entry.txt
```
