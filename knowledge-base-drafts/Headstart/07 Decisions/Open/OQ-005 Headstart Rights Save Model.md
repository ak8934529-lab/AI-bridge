---
title: "OQ-005 Headstart Rights Save Model"
type: work
doc_type: decision
id: OQ-005
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-005 Headstart Rights Save Model

**In short:** Does the live Rights Management page save when a switch is flipped, or is a save step missing?

| | |
|---|---|
| Asked by | Our audit, 2026-10-27 |
| Waits on | Headstart tech team, or a test on the stage site |
| Blocks | Whether the redesign's "Review and save changes" step matches the product's behaviour |

## Context

The page shows no Save, Cancel or Reset anywhere ([[Headstart Rights Management As-built]]). Nothing was toggled during the audit, because a change could have been applied to a real role. The redesign adds an explicit review-and-save step with a confirmation ([[Headstart Rights Management Redesign]]).

## Options

| Option | For | Against |
|---|---|---|
| A. Autosave on each switch | Matches a page with no Save | Risky for permissions; no review |
| B. Save is missing and flips are lost | Would explain the page | Unlikely for a permissions page |

## Recommendation

[Proposal] Ask the tech team; do not test on a role that is in use.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Rights Management As-built]]
