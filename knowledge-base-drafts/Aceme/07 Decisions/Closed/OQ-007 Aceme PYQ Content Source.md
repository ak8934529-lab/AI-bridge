---
title: "OQ-007 Aceme PYQ Content Source"
type: work
doc_type: decision
id: OQ-007
status: closed
review: draft
created: 2026-12-17
owner:
decided: 2026-12-17
generated: true
tags: [work, aceme, decision]
---

# OQ-007 Aceme PYQ Content Source

**In short:** What is in PYQ, and does it stay in the student app?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Practice screens |

## Context

The PYQ page is blank in the dev tenant ("No subjects found for this category") and its title reads "Post Year Questions". We do not know the structure (subject, year, paper) or whether it is practice or reading material.

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Keep: subjects, then papers, as practice | Gives the nav item a purpose | Needs content per school |
| B. Hide it where a school has no content | No empty page | Navigation differs by school |

## Recommendation

[Proposal] A, designed with a proper empty state; B as a setting.

## Decision

A. Keep PYQ as practice, with subject then paper. Closed 2026-12-17.

Delegated to the agent. The admin Question Database holds test sections, and some are named as past-year papers ("Physics - JEE - Mains - PYQ", "SSC-English ( PYQ )"). So PYQ is a view of sections marked as past-year papers. Design a subject list, a paper list and a real empty state. Hiding the item per school is a setting.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
