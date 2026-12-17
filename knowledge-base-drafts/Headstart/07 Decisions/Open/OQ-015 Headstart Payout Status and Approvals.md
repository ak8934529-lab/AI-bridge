---
title: "OQ-015 Headstart Payout Status and Approvals"
type: work
doc_type: decision
id: OQ-015
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-015 Headstart Payout Status and Approvals

**In short:** What are the states of a consultant payout, and who approves it?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 2.3 and 10) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Consultant dashboard; admin payout screen |

## Context

Section 2.3 says approvals are controlled by permissions; section 10 shows "payout status" on the consultant dashboard. No states, approver or payment date rule are written.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Calculated, Approved, Paid | Simple | No on-hold or disputed state |
| B. Calculated, Approved, On hold, Paid, Cancelled | Covers disputes | More to design |

## Recommendation

[Proposal] B, set at the monthly freeze by an admin with approval rights.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
