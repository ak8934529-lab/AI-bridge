---
title: Headstart Attribution Incentive and Voucher Module
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-17
sources: ["Requirements doc: Attribution, Incentive and Voucher Management (Dec 5, 2026, written by the developer), read 2026-12-17"]
generated: true
tags: [work, product, module]
---

# Headstart Attribution Incentive and Voucher Module

**In short:** A planned module that shares the credit for each lead, paid application and enrollment among the people and sources who contributed, then turns that credit into incentive points for employees and rupee payouts for external consultants. This note summarises the developer's requirements and our analysis. It is a plan: nothing is designed or built yet, and 17 questions are open.

**Source:** the requirements doc (a developer-written specification with five diagrams and mockups). **Read on:** 2026-12-17.

## Parts of the module

| Part | What it adds | Builds on |
|---|---|---|
| A. Voucher management | One-time 8-character codes, partly masked for students; auto-apply or manual entry; applied per application; statuses Active, Applied, Consumed, Revoked, Discontinued | The existing voucher module (generation, discount, eligibility, bulk creation stay as they are) |
| B. Lead ownership inputs | Primary and secondary source; the admin decides the owner, with no time limit | Existing Lead Manager duplicate detection |
| C. Multi-level attribution | Shares per contributor at lead, application and enrollment level; each level totals exactly 100.00%; default rules; every change logged | A new drawer on the lead page |
| D. Incentive points (internal) | Points = base points x attribution %, plus activity points, slabs, targets, monthly freeze | Settings |
| E. Consultant payout (external) | Rupees = slab rate x attribution %, per programme and level, gross or net, effective dates | Settings |
| F. Counsellor leaderboard | Weekly and monthly rank by points; bonus % for positions 1 to 10 | Dashboards |

## Rules in one place

- **Stages:** Lead (enquiry created), Paid Application (application fee paid, directly or by voucher), Enrollment (semester fee paid to the institution). A lead can have many applications; an application has at most one enrollment.
- **Contributors:** a user or a source already in the CRM. A user's type (internal or external) is fixed. Internal earns points; external earns rupees.
- **Attribution:** equal split by default; the last contributor takes the rounding difference; saving is blocked until the total is 100.00%; contributors see only their own share. No bulk editing.
- **Incentive:** (conversion points + activity points) x monthly multiplier x (1 + leaderboard bonus %), calculated monthly and frozen by an admin.
- **Payout:** a contributor's attributed count (the sum of their shares in the period) picks the slab; each record pays the slab rate x the contributor's share. Rate lookup: the consultant's programme rate, then their default, then the university default.
- **Multi-tenant:** every rate, point value, slab, target, bonus and voucher is set per university.

## Worked examples, checked

All of these were recomputed on 2026-12-17 and are right: points example 4,000 + 2,000 + 400 = 6,400, x 0.5 = 3,200, +10% = 3,520; consultant slab example 9 + 4 x 50% = count 11, rate Rs 1,500, total Rs 16,500 = 11 x 1,500; net example 10 x Rs 25,000 = Rs 2,50,000; mixed MBA record Rs 24,000 and 800 points; leaderboard 80 to 88.

## What it implies for design

- **Settings:** points and slabs, targets, monthly multiplier and freeze, consultant payout structures, university default rates, leaderboard bonus tables. Use the two-pane Settings pattern of [[Headstart Activity Manager Redesign]] and [[Headstart Lead Field Categories]]. The payout and target grids in the doc are wide users x programmes matrices; our rule is a list plus a detail pane ([[Headstart Design Decisions]]).
- **Lead page:** the attribution drawer (stage tabs, default-rule banner, share inputs with a running total, Add contributor, Split equally, Reset to default, Save) and the apply-voucher flow in the payment section.
- **Dashboards:** counsellor, consultant and admin, each showing only what that role may see.
- **Rights:** new per-action permissions (edit attribution, configure incentives, freeze a month, approve payouts) in [[Headstart Rights Management Redesign]].

## Open

The 17 questions are listed in [[Headstart Attribution Module Questions]], from [[OQ-006 Headstart Default Attribution at Enrollment]] to [[OQ-022 Headstart Net Payout in Negative Months]]. The ones that block the first screens are in its group A.

## Connects to

[[Headstart]] · [[Headstart Product Overview]] · [[Headstart Requirements Index]] · [[Headstart Glossary]]
