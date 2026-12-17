---
title: "OQ-019 Headstart Slab Cliff"
type: work
doc_type: decision
id: OQ-019
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-019 Headstart Slab Cliff

**In short:** Should a higher slab apply to every record in the month, or only to records above the threshold?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 6.4, 7.3 and 11) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Slab editor; payout preview |

## Context

The slab the attributed count falls in sets the rate for every record. In the doc's example a count of 10 pays 10 x Rs 1,000 = Rs 10,000, and a count of 11 pays 11 x 1,500 = Rs 16,500. One more enrollment is worth Rs 6,500. That rewards splitting or holding back conversions.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Keep: the slab rate applies to all records (as written) | Simple to explain | A cliff |
| B. Marginal slabs: the new rate applies only above the threshold | No cliff | Harder to read on a statement |

## Recommendation

Owner's call. [Proposal] Whichever is chosen, show a payout preview that names the slab and the cliff.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
