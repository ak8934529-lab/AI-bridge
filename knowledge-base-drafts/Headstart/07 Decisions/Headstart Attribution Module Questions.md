---
title: Headstart Attribution Module Questions
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
generated: true
sources: ["Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17"]
tags: [work, headstart, decision]
---

# Headstart Attribution Module Questions

**In short:** The 17 questions to put to the developer and the product owner before the Attribution, Incentive and Voucher module is designed. Each is its own note in `Open/`. Group A blocks a screen; group B can be answered while the first screens are drawn. Nothing here is decided.

## Group A: blocks a screen

| Question | Short form | Doc section |
|---|---|---|
| [[OQ-006 Headstart Default Attribution at Enrollment]] | At enrollment, who gets the default 100% attribution: the lead owner or the user who uploads the fee receipt? | 5.1 and 5.3 |
| [[OQ-007 Headstart Voucher Code Masking with Manual Entry]] | Where does masking apply, when manual-entry vouchers share the full code with the student? | 3.1 and 3.2 |
| [[OQ-008 Headstart Base Points versus Slabs]] | How do base points per programme and level combine with slab points per conversion? | 6.2 and 6.4 |
| [[OQ-010 Headstart Unit of the Final Incentive]] | Does a counsellor see the final incentive as points or as rupees? | 6.1, 6.6, 6.7, 10 |
| [[OQ-012 Headstart What Sources Earn]] | What does a source earn when it holds attribution? | 2.1 and 2.2 |
| [[OQ-021 Headstart Audit Log Module]] | Does the Audit Log module the doc relies on exist, and can it record attribution changes? | 5.4 |

## Group B: can wait for the first screens

| Question | Short form | Doc section |
|---|---|---|
| [[OQ-009 Headstart Monthly Multiplier per Profile]] | Is the monthly multiplier one number for everyone, or can it differ per profile? | 6.6 |
| [[OQ-011 Headstart Leaderboard Bonus Weekly and Monthly]] | When both a weekly and a monthly position bonus apply, how do they combine? | 6.6, 8.3 and 11 |
| [[OQ-013 Headstart Team Lead Targets and Leaderboard]] | Do team leads and head counsellors earn their own conversion points and appear on the leaderboard? | 6.6 and 8.1 |
| [[OQ-014 Headstart Seat Booking Amount Stage]] | Is the seat booking amount a fourth conversion stage, part of enrollment, or part of the paid application? | 1 and 5.1 |
| [[OQ-015 Headstart Payout Status and Approvals]] | What are the states of a consultant payout, and who approves it? | 2.3 and 10 |
| [[OQ-016 Headstart Corrections After a Freeze]] | How is a mistake in a frozen month corrected? | 5.4 and 6.6 |
| [[OQ-017 Headstart Conversion Cut-off Date]] | Which date places a conversion in a month: payment date, receipt upload date or admin entry date? | 6.6 and 7.3 |
| [[OQ-018 Headstart Tax on Consultant Payouts]] | Are TDS, GST and invoices part of this module? | 7 |
| [[OQ-019 Headstart Slab Cliff]] | Should a higher slab apply to every record in the month, or only to records above the threshold? | 6.4, 7.3 and 11 |
| [[OQ-020 Headstart Per-Lead Payouts]] | Should a consultant be paid per lead? | 7.2 |
| [[OQ-022 Headstart Net Payout in Negative Months]] | What happens when withdrawals in a month exceed conversions on a net basis? | 7.4 and 11 |

## How to use this

Send group A first. The answer goes into the question's "Decision" section (filled by the owner), the note moves to `Closed/`, and the module note is corrected. Ids continue from [[OQ-005 Headstart Rights Save Model]].

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]]
