---
title: "OQ-008 Aceme Student Figma Location"
type: work
doc_type: decision
id: OQ-008
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, aceme, decision]
---

# OQ-008 Aceme Student Figma Location

**In short:** Which Figma file and page should the student-side screens go in?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Phase 0 |

## Context

The Aceme designs live on the "Aceme Designs" page of the Quizzy file, which holds the admin style. The student side is a different look (red, Poppins and Inter).

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. A new page "Aceme Student" in the Quizzy file | One file for Aceme | The file is large and slow to export |
| B. A new file for the student app | Clean, fast | Components must be copied across |

## Recommendation

[Proposal] A, a new page, with its own components section.

## Decision

Open, leaning A. The designer said to take reference from the Quizzy project because it was the basis of Aceme's design. Quizzy is the file that already holds the Aceme designs, so a new page in it fits. Not yet drawn: the AI Bridge plugin was not connected on 2026-12-17, so the file could not be read. Needs the plugin opened in the Quizzy file, and the file key.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
