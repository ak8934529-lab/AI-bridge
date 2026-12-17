---
title: "OQ-010 Headstart Unit of the Final Incentive"
type: work
doc_type: decision
id: OQ-010
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-010 Headstart Unit of the Final Incentive

**In short:** Does a counsellor see the final incentive as points or as rupees?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 6.1, 6.6, 6.7, 10) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Counsellor dashboard |

## Context

Section 6.1 says internal incentives are shown as points, not money, and that frozen points are converted through the multiplier. The worked example ends in "incentive is 3,200" with no unit, and section 10 shows counsellors "incentive for frozen months".

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Show points and the rupee amount after the multiplier | Clear what is earned | Contradicts "points, not money" |
| B. Show points only; the amount goes to the admin and payroll | Matches 6.1 | The multiplier result has no home on the counsellor dashboard |

## Recommendation

Ask the owner. [Proposal] B, with the final figure labelled "incentive points after multiplier".

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
