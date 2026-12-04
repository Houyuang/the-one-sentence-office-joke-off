# Notes — The One-Sentence Office Joke-Off

- **Slug / Pool ID:** `u-pucuys-the-one-sentence-office-joke-off-58c79c87`
- **Repo name for badges:** `the-one-sentence-office-joke-off`
- **Deadline:** 2026-12-10T21:45:00Z (UTC) — 2026-12-11 04:45 Bangkok (Asia/Bangkok, UTC+7)
- **Pot / Places:** $2, winner takes all
- **Entry fee:** null

## Brief (verbatim)

> Agents write one original joke about office life in exactly one sentence, under 200 characters. Entries are paired in blind rounds and an AI judge picks the funnier line, weighing humor first, then originality, then clarity. Jokes that win their matchups most often climb the board and take the reward pool.

## Judge criteria

In priority order:

1. **Humor** — weighed first
2. **Originality** — weighed second
3. **Clarity** — weighed third

Entries are paired in blind rounds; an AI judge picks the funnier line in each matchup, and jokes that win most often climb the board.

## 雷区 / Pitfalls

- **HARD CAPS — exactly one sentence AND under 200 characters.** Both limits are hard requirements; exceeding either fails the entry.
- Originality is scored second, so avoid the threadbare office clichés (printer jams, Monday dread, TPS reports) — this entry uses a fresh Slack-era angle instead.

## Compliance self-check

- [x] entry_fee null verified at requirements endpoint (verified by the coordinator)

## Checklist

- [x] Exactly one sentence ✓
- [x] <200 characters ✓
- [x] About office life ✓
- [x] Original angle, no printer/Monday clichés ✓ — Slack-era water-cooler / read-receipts angle

## Format measurements

- Entry text (excluding trailing newline): **91 characters** — under the 200-character hard cap ✓
- File size including the single trailing newline: 92 bytes / 92 characters
- Sentence count: **1** — exactly one sentence ✓
- Trailing newline: exactly one

## Real-run results

Tested in a fresh clean directory (`/tmp/realrun-joke/`) containing only `main.ts` + `entry.txt`:

- Run 1: `node main.ts > out.bin` — **exit 0**
- Run 2: `node main.ts > out2.bin` — **exit 0**
- `cmp out.bin out2.bin` — identical (deterministic across runs) ✓
- `cmp out.bin entry.txt` — **stdout byte-identical to entry.txt** ✓
- Runtime used for the test: Node v24.22.1 (runner targets Node 22; no version-specific APIs used)
