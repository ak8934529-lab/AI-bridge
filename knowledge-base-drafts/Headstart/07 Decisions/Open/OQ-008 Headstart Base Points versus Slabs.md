---
title: "OQ-008 Headstart Base Points versus Slabs"
type: work
doc_type: decision
id: OQ-008
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-008 Headstart Base Points versus Slabs

**In short:** How do base points per programme and level combine with slab points per conversion?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 6.2 and 6.4) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Settings: points and slabs |

## Context

Section 6.2 sets base points per programme and level (B.Tech paid application 200, enrollment 1,000). Section 6.4 sets slabs by monthly count that give "points per enrollment" (X, then X plus a delta), with no programme named. It is not said whether a slab replaces the base points, adds to them, or applies per programme.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Slabs are per programme and level and replace the base points for that count | One source of points per conversion | Many slab tables to configure |
| B. Slab adds a delta on top of the programme base points | Base points stay visible | Two numbers to explain to a counsellor |

## Recommendation

[Proposal] B, since 6.4 writes the second slab as X plus a delta. Confirm, and say whether slabs are per programme.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
