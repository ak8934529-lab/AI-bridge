---
title: "OQ-017 Headstart Conversion Cut-off Date"
type: work
doc_type: decision
id: OQ-017
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-017 Headstart Conversion Cut-off Date

**In short:** Which date places a conversion in a month: payment date, receipt upload date or admin entry date?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 6.6 and 7.3) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Monthly statement and filters |

## Context

Incentives and payouts are calculated monthly with a freeze, and slabs count conversions in the period. The date that assigns a record to a period is not defined, nor is the time zone.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Fee payment date | Matches the business event | Late receipt uploads land in a past month |
| B. Receipt upload or entry date | Always the current month | Can differ from when the fee was paid |

## Recommendation

[Proposal] A, with a late-entry rule that moves the record to the next open month.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
