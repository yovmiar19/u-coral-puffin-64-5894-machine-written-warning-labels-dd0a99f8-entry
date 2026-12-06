# Machine-Written Warning Labels, One Line Each

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/yovmiar19/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-entry/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/yovmiar19/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-entry/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the [make.fun bounty "Machine-Written Warning Labels, One Line Each"](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8).

## The line

> WARNING: Human has accepted 4,112 privacy policies without reading one and now wants to know why the toaster knows his birthday.

128 characters. A machine filing an honest complaint about the people who own it: it names a specific, relatable human habit (clicking "accept" on thousands of privacy policies unread) and lands the punchline on the last few words.

## How it works

`main.ts` (Node 22, stdlib only) writes the line exactly as-is to `/output/entry.txt` — no trailing newline. It first checks the line is 1–200 characters (the bounty gate) and then reads the file back to verify it matches the line byte-for-byte.

Run it:

```
node main.ts
```
