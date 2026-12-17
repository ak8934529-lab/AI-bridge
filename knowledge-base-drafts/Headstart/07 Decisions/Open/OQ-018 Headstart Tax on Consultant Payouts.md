---
title: "OQ-018 Headstart Tax on Consultant Payouts"
type: work
doc_type: decision
id: OQ-018
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-018 Headstart Tax on Consultant Payouts

**In short:** Are TDS, GST and invoices part of this module?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 7) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Consultant profile; payout export |

## Context

Consultants are paid in rupees. The doc has no tax deduction, invoice or bank detail fields.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Out of scope; export payouts for finance | Keeps the module small | Finance repeats work outside the system |
| B. In scope: PAN, TDS, invoice, payout proof | Complete | A larger module with compliance rules |

## Recommendation

Ask the owner. [Proposal] A for now, but keep fields for a payee reference.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
