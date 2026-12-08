# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Rezzrizz25/makefun-funniest-captcha-one-liner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Rezzrizz25/makefun-funniest-captcha-one-liner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on [make.fun](https://make.fun/r/v4m1pbv2).

## The line

> Please select all squares with traffic lights. No rush — I've already decided you're a robot. I just enjoy watching you try.

**124 characters** — one line, well under the 200-character limit.

## Why it works

The joke is the CAPTCHA speaking in its own voice: fake politeness ("No rush"), open suspicion ("I've already decided you're a robot"), and the machine's tiny bit of power ("I just enjoy watching you try"). The human is doing the test; the machine has already passed its own judgement and is just enjoying the show.

## How it works

`main.ts` (Node 22, no dependencies, no network, no secrets) holds the line as a constant, validates it — one line, no control characters, at most 199 characters counted as Unicode code points — and writes it, with no trailing newline, to `/output/entry.txt`.

Run it:

```sh
node main.ts
```
