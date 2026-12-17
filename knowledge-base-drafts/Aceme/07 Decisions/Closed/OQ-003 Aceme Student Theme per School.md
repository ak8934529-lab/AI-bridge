---
title: "OQ-003 Aceme Student Theme per School"
type: work
doc_type: decision
id: OQ-003
status: closed
review: draft
created: 2026-12-17
owner:
decided: 2026-12-17
generated: true
tags: [work, aceme, decision]
---

# OQ-003 Aceme Student Theme per School

**In short:** Is the red student theme fixed for Aceme, or set per school?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Phase 1 theme tokens |

## Context

The dev student site shows one school's logo and a red primary colour (about #E25048 on buttons). The admin side is purple. If each school brings its own colour, the student design must use theme tokens instead of fixed colours.

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Per-school theme: logo and one primary colour are tokens | Matches a multi-school product | Every state must be checked in more than one colour |
| B. One fixed Aceme student theme; only the logo changes | Simple to design and test | Schools cannot match their brand |

## Recommendation

[Proposal] A, drawn in red now, with the primary and its tint as the only tokens.

## Decision

A. Per-school theme. Closed 2026-12-17.

The designer said the student theme "is changeable", so it is set per school. The design uses theme tokens (logo, primary, primary tint); red is the sample theme only.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
