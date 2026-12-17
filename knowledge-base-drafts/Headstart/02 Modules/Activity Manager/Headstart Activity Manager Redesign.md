---
title: Headstart Activity Manager Redesign
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-07
sources: ["Figma file: Activity stage (626P2LqFjF7i1QtkqR40XG), read 2026-12-05 to 2026-12-07", "Designer's requirements, 2026-12-07"]
generated: true
tags: [work, product, module]
---

# Headstart Activity Manager Redesign

**In short:** Activities (such as a call back) and their dispositions (outcomes) are configured in Settings and used on the lead profile's Activity tab. This note records the redesign: a two-pane settings page, popups for create and edit, and an Activity tab with a timeline. All designed; not built.

**Source:** Figma "Activity stage". **Read on:** 2026-12-07.

## Requirements (the designer's list of nine, 2026-12-07, grouped here into six)

1. Dispositions behave like lead stage and sub-stage.
2. Create the activity by name first, then its dispositions.
3. Per disposition: a task yes or no, mandatory yes or no, a lead-stage trigger, user access, status, rename.
4. An apply-on-lead screen.
5. A follow-up popup with calendar and time on the left and the day agenda on the right.
6. The Activity tab as a timeline or cards.

Earlier comments: an Activity tab with list, add and mark done; a "+N" chip for several activities; show the latest activity by default; redesign the Course Configuration activity and disposition section in the Rights Management style (done 2026-12-06); an advanced view of lead and applicant profile (deferred, see [[OQ-004 Headstart Advanced Lead Profile View]]).

## What was designed

- **Settings (3 frames):** activities list left, dispositions table right. Create and edit are popups over the list, not pages. Rename is a pencil beside the name that opens an inline field. The disposition popup uses toggles for task, mandatory and status, and a Role plus User dropdown pair for access.
- **Lead profile (3 frames):** Activity tab, apply-on-lead, follow-up popup (date and an M3 clock dial side by side, no slots, day agenda right).
- **Earlier:** an Activity tab added to the ten Component 409 tab strips, a new variant "Activity" with Add Activity, filters, table and Mark done, and the Dashboard line "Activity: Call back | Not reachable" with a "+3" chip.
- Band "Stage 3 - Configure activities (new)" `40000034:25045` on the Activity Journey page holds the nine frames; stages 1 and 2 are kept.

## Components used

Dropdown "Component 500" in set `8:17423`; button Filter set `8:17798`; Switch `1:2188` on and `75:17344` off; radio set `1:9201`; input = plain frame (stroke `#e6e8f0`, r8, h40). These ids are for the "Activity stage" file only.

## Why it matters elsewhere

The same two-pane pattern was reused for [[Headstart Lead Field Categories]].

## Connects to

[[Headstart]] · [[Headstart Design System]] · [[Headstart Figma Files]]
