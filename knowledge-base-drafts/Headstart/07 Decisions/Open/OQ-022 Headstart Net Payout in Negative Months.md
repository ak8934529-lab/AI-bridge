---
title: "OQ-022 Headstart Net Payout in Negative Months"
type: work
doc_type: decision
id: OQ-022
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-022 Headstart Net Payout in Negative Months

**In short:** What happens when withdrawals in a month exceed conversions on a net basis?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 7.4 and 11) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Consultant dashboard; statement |

## Context

On a net basis, withdrawals are subtracted in the month they happen, so a month can have a negative net count and a negative payout. A withdrawal can also lower the attributed count and move a consultant down a slab.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Carry the negative balance forward | Recovers the overpayment | A running balance to show |
| B. Floor each month at zero | Simple | Overpayments are never recovered |

## Recommendation

[Proposal] A.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
