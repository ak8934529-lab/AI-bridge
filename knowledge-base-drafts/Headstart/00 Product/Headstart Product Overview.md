---
title: Headstart Product Overview
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-10-27
sources: ["Headstart stage site, Rights Management page, read 2026-10-27", "KB article: Lead field categories and Lead Details redesign, read 2026-12-15", "Figma files listed in Headstart Figma Files"]
generated: true
tags: [work, product, headstart]
---

# Headstart Product Overview

**In short:** Headstart is a web CRM for colleges: it captures prospective students as leads, tracks them through admission stages, takes applications and fees, runs campaigns and calls, and reports on all of it. This note says what it covers, from what we have seen; it is not a requirements document.

**Source:** stage site, Figma files, one KB article. **Read on:** 2026-12-17 (stage page itself last read 2026-10-27).

## What it is for

- **The customer is a college** (or a group of colleges). Each college configures its own stages, fields, templates and roles. [Assumption: configured per college, from the KB article's "per college" wording about field categories.]
- **The main flow:** a lead comes in (form, upload, campaign, call), a counsellor works it through lead stages and sub-stages with activities and calls, it becomes an application, fees are paid, interviews and vouchers follow. [Unverified: stated from the module names, not from a flow document.]
- **Who works in it:** counsellors, managers, finance, QA, panelists and administrators; see [[Headstart Roles and Users]].

## Modules

The 23 module groups below are the ones Rights Management lists (read 2026-10-27; 71 menus in all). They are the best inventory we have of the product's surface. The left navigation also shows four more (Accounts Manager, WAT Details, Admission Manager, Conversation Manager) that Rights Management does not list. State and design coverage per module: [[Headstart Module Status]].

| Area | Modules (menu count in Rights Management) |
|---|---|
| Leads and applicants | Lead Manager (6), Application Manager (2), Client Manager (3), Data Segment Manager (1), Offline Data (4), Interview Manager (4), Form Desk (4) |
| Outreach | Campaign Manager (2), Communication (1), Marketing (1), Template Manager (5), Automation (4), Call Manager (2), Campaign Performance (1) |
| Money | Voucher Manager (1); Credit Manager is a page of its own [Unverified: it has no entry in the Rights list] |
| Insight | Dashboard (12), Report and Analytics (1), Query Manager (1) |
| Admin | User Access Control (8), Setting (2), Others (4), Features (1), Resources (1) |

## Scope of our work

We redesign and extend screens; we do not build the product. Modules we have worked on: Lead Manager (field categories, advanced filter, activity tab), Activity Manager settings, Rights Management, Credit Manager, and the global search. Everything else is untouched.

## Open

- Who owns the product on the client side, its release cadence and its stack are not recorded. ⚠ add when known.

## Connects to

[[Headstart]] · [[Headstart Module Status]] · [[Headstart Roles and Users]] · [[Headstart Glossary]]
