---
title: "OQ-014 Headstart Seat Booking Amount Stage"
type: work
doc_type: decision
id: OQ-014
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-014 Headstart Seat Booking Amount Stage

**In short:** Is the seat booking amount a fourth conversion stage, part of enrollment, or part of the paid application?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 1 and 5.1) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Stage tabs on the attribution drawer; payout structure toggle |

## Context

The journey has three stages: Lead, Paid Application, Enrollment (semester fee). Section 5.1 gives the receipt uploader the credit for "seat booking amount or enrollment fee", so a seat booking amount seems to count, but it is not a stage.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Seat booking counts as the enrollment event | No new stage | Enrollment is defined as the semester fee |
| B. A separate stage with its own attribution | Accurate | More levels everywhere |

## Recommendation

Ask the developer how a seat booking is stored today.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
