---
title: "OQ-009 Headstart Monthly Multiplier per Profile"
type: work
doc_type: decision
id: OQ-009
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-009 Headstart Monthly Multiplier per Profile

**In short:** Is the monthly multiplier one number for everyone, or can it differ per profile?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 6.6) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Settings: monthly multiplier and freeze |

## Context

The doc says "multiplier may be different for each profile" and also "the admin sets that month's multiplier", singular.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. One multiplier per month for the whole university | Simple; one field | Contradicts the per-profile line |
| B. A default per month, overridable per profile | Matches both lines | More to configure and audit |

## Recommendation

[Proposal] B, with the university default shown first.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
