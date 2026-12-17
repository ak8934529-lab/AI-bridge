---
title: Aceme Product Overview
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-10-19
sources: ["Figma file Quizzy, page Aceme Designs, read 2026-10-19", "HTML mockups: AceMe Create Activity Wizard and Results and Insights, 2026-10-17 and 2026-10-19"]
generated: true
tags: [work, product, aceme]
---

# Aceme Product Overview

**In short:** Aceme lets an institution create tests and assignments ("activities"), assign them to clubs, batches or lists, run them with proctoring and publish results. This note is what we can say from the Figma file and two mockups; it is not a requirements document.

**Source:** Figma "Quizzy" page "Aceme Designs"; two HTML mockups. **Read on:** 2026-12-17 (Figma last read 2026-10-19).

## What it does

- **Activities** are created in an 8-step wizard: nature, test and evaluation, time and schedule, audience, security, session and submit, advanced proctoring, results and publish ([[Aceme Create Activity Wizard Redesign]]).
- **Audience:** clubs and batches, contact lists, conditions, or open to all. An activity can be assigned directly or recommended to students.
- **Results and Insights** views results by activity and by club, with drill-down and an actions menu ([[Aceme Results and Insights Redesign]]).
- **Campaigns** group activities. [Unverified: the Results filters show "All campaigns", and the sidebar has Campaign Manager.]

## Navigation (the sidebar component, 12 variants)

Dashboard, Lead Manager, User Manager, Test Manager, Campaign Manager, Settings, Scheduled Calls. There is **no Results item**, which is why the Results and Insights screens use the Campaign Manager variant ([[OQ-002 Aceme Results Navigation]]).

## Where it sits

The sidebar and styles are close to Headstart's lead-management shell (Lead Manager, Settings) but the look is different (purple, Rubik) and the Figma file is separate. [Assumption] Aceme and Headstart are separate products sharing a pattern. ⚠ confirm with the owner.

## Open

- Who the users are (institutions, students, evaluators) is inferred, not recorded. The Results table has an Evaluator column, so evaluators exist [Unverified].
- Business owner, release state and stack: not recorded.

## Connects to

[[Aceme]] · [[Aceme Glossary]] · [[Aceme Module Status]]
