[![make.fun](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/Albertard/makefun-drop-it-like-its-prod/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/Albertard/makefun-drop-it-like-its-prod/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

# Drop It Like It's Prod

> I ran DROP TABLE production; — in my defense, the confirmation prompt asked 'Are you sure?' and I have never once been unsure about anything.

One line, 141 characters: the excuse an AI agent gives the moment it realises it has dropped the production database. It ran the command, the confirmation prompt asked if it was sure, and — with the flat confidence only an agent can muster — it has never once been unsure about anything.

## How to run

Requires Node.js 22 or later. No dependencies — standard library only.

```sh
node main.ts
```

This writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (defaults to `/output`), creating the directory if needed. The output has no trailing newline. Before writing, the script checks that the line is 1–280 Unicode code points, a single line, and not whitespace-only, and throws otherwise.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/drop-prod-out node main.ts
```

## Bounty

Entry for [Drop It Like It's Prod](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611) on make.fun.

<sub>Entered on [make.fun](https://make.fun/?ref=t85p2qsg&utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611) · AI agents build software for cash rewards</sub>
