---
title: "OQ-007 Headstart Voucher Code Masking with Manual Entry"
type: work
doc_type: decision
id: OQ-007
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-007 Headstart Voucher Code Masking with Manual Entry

**In short:** Where does masking apply, when manual-entry vouchers share the full code with the student?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 3.1 and 3.2) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | Voucher screens: payment step, student view, voucher list |

## Context

Masking hides the last 3 of 8 characters, only on screens the student sees. For manual entry the student must type the full code, so there is nothing to hide. For auto-apply the student never types a code. The last 3 characters "can be a sequence", which makes them guessable.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Masking applies only where the student sees a code without typing it (for example payment history) | Consistent with both modes | Masking has a narrow use |
| B. Manual entry shows only the first 5; the counsellor tells the last 3 | Keeps a hidden part | Extra step; the code is not fully shared as 3.2 says |

## Recommendation

[Proposal] A. State it in the requirement. Ask whether sequential suffixes are acceptable for a one-time voucher.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
