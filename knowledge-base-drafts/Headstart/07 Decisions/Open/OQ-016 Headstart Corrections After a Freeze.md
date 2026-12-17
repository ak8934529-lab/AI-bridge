---
title: "OQ-016 Headstart Corrections After a Freeze"
type: work
doc_type: decision
id: OQ-016
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-016 Headstart Corrections After a Freeze

**In short:** How is a mistake in a frozen month corrected?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 5.4 and 6.6) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Freeze screen; monthly statement |

## Context

Frozen figures cannot change; later attribution edits apply to the next unfrozen month. A wrong payout or points total has no reversal entry.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. An adjustment line in the next month | Keeps the frozen month intact | Months no longer match their own records |
| B. Admin unfreezes with a logged reason | Fixes the source month | Frozen no longer means final |

## Recommendation

[Proposal] A, shown as a labelled "Adjustment" row.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
