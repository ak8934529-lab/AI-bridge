---
title: "OQ-011 Headstart Leaderboard Bonus Weekly and Monthly"
type: work
doc_type: decision
id: OQ-011
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-011 Headstart Leaderboard Bonus Weekly and Monthly

**In short:** When both a weekly and a monthly position bonus apply, how do they combine?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 6.6, 8.3 and 11) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Settings: leaderboard bonus tables; counsellor dashboard "on track for" |

## Context

The incentive formula has one term, (1 + leaderboard bonus %), but section 11 says weekly and monthly bonuses can both apply. It is not said whether they add, multiply, or apply to different slices of the points.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Add the two percentages | Simple | A big bonus for double wins |
| B. Multiply (1 + weekly) by (1 + monthly) | Compounds fairly | Harder to explain |
| C. Weekly bonus applies to that week's points only | Each bonus has a clear base | Needs weekly points stored |

## Recommendation

Ask the owner. [Proposal] A.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
