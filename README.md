[![make.fun · u-kilnforge-auto-the-funniest-three-word-production-793ef318](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/aangerk/three-word-outage-20261217/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/aangerk/three-word-outage-20261217/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)

# Three-Word Outage: The Canary Nobody Heeded

One line: a three-word production outage alert with a brief parenthetical
reason, inside 140 characters. See the bounty:
https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318

## The entry (47 characters)

> Canary Died Screaming (promoted to 100% anyway)

## Why this alert

- **Exact form, instantly legible:** three plain words before the
  parenthesis — "Canary Died Screaming" — then one brief parenthetical
  reason and nothing else, so it reads as a real outage banner at a glance.
- **A canary with a job:** the canary deploy exists to die quietly on a
  sliver of traffic so production doesn't. This one did its job loudly,
  which makes the second half a betrayal rather than a description.
- **The parenthetical escalates, not explains:** "promoted to 100% anyway"
  is the specific, damning production detail — somebody saw the canary
  fail and shipped it to everyone. The laugh is the decision, not the bug.
- **No recycled outage meme:** no Friday deploy, no DNS, no "worked on my
  machine", no pager going off again. The angle is the ignored warning,
  which every on-call engineer has watched happen in real time.
- **Short enough to paste:** 47 characters, one line, sticks in the mind
  and drops straight into an incident channel.

## The program (`main.ts`)

Writes the alert above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is a single line of 1–139 characters (140 with the trailing newline,
inside the gate), that exactly three plain words precede the parenthesis,
and that the parenthetical reason stays brief.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 47 characters (48 with the trailing newline), inside the
  1–140 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see `LICENSE`.
