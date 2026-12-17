---
title: "OQ-002 Aceme Results Navigation"
type: work
doc_type: decision
id: OQ-002
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, aceme, decision]
---

# OQ-002 Aceme Results Navigation

**In short:** Where does Results and Insights live in Aceme's sidebar? The sidebar has no Results item.

| | |
|---|---|
| Asked by | The agent, from the 2026-10-19 build |
| Waits on | The designer or the product owner |
| Blocks | A correct sidebar state on the six Results screens |

## Context

The Sidebar component has twelve variants and none has a Results item. The Results screens use the Campaign Manager variant by the designer's choice ([[Aceme Design Decisions]]). A real item would need a new Sidebar variant, which changes a shared component.

## Options

| Option | For | Against |
|---|---|---|
| A. Keep Results under Campaign Manager | No change to the Sidebar | Results is hard to find |
| B. Add a Results item to the Sidebar | Findable | A new variant for every sidebar state, 12 or more |

## Recommendation

[Proposal] A until the owner says Results is a top-level module.

## Decision

Open.

## Addendum (2026-12-17, generated)

The real admin app (dev site) has "Results & Insights", "Students" and "Evaluation" as top-level sidebar items, which our Sidebar component does not have. So the answer in practice is option B. The open part is only whether to add those items to the Figma Sidebar component, and the admin plan will do so.

## Connects to

[[Aceme]] · [[Aceme Results and Insights Redesign]]
