---
title: Headstart Advance Filter Redesign
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-01
sources: ["Figma file: Advance Filter (VXtn6l9Eqnhu9nqeHGdxx3), read 2026-11-25 to 2026-12-01", "Reviewer comments on the file, 2026-11-25 and 2026-11-28"]
generated: true
tags: [work, product, module]
---

# Headstart Advance Filter Redesign

**In short:** A redesign of the Lead Manager's advanced filter: groups of conditions joined by AND or OR, with save, share and an AI search. The chosen layout is a drawer ("2A"); it is designed, not built. This note records the model, the screens and what the reviewer asked for.

**Source:** Figma file "Advance Filter". **Read on:** 2026-12-01.

## Rule model (the one every sample follows)

- Selected quick filters always AND together. Advanced rules add "must also match" on top.
- A group says ALL or ANY. One AND/OR sits between groups.
- Show the same example filter on every screen so counts and chips agree.

## References and the starting point

Three reference images (a toolbar with a Filter popover, a builder modal with Group 1 and Group 2, a left filter rail) and the original advance filter panel with its field picker (categories: Student Details, System Activity, Communication, Application, Calling, Sample Category). The reference images are inspiration mocks, not live screens.

## What was built

- **Redesign samples page:** 14 boards of the drawer (empty, filled, field picker, field search, choosing values, operator menu, date range, rule with no value, groups collapsed, 10 values, AI, Save popup, Share popup, field panel docked) in 5 sections: Main screens, Adding and editing rules, Save and share, Edge cases, and "Before the comments" (11 older boards, pinned by reviewer comments: never delete). About 40 prototype links.
- **Other samples page:** the rejected or alternative directions (S1 to S5 and 2B to 2D).
- **AI filter journey** (section `131:63676`, 8 boards over the designer's own lead listing page): Ask AI button, docked panel with suggestions, reading the prompt, AI proposes a filter card (Replace or Add), applied, follow-up diff, advanced quick-apply, cannot match. The designer's original toolbar stays one row; the panel is narrowed.

## Reviewer comments (2026-11-25 to 2026-11-28)

Where Save is; design sharing a filter; the AI search section; the picker showing all fields in a bigger frame. Then eight more (2026-11-28): applied-filter listing and remove flow, an explanation of the "about 1,248" match count, a checkbox instead of "+" in the field panel, an X to close the Add-field panel, AI search on the listing, Share only after a filter is applied, saved and shared filters in the Saved Filter dropdown. Answered by the v2 set and the "Applied Filter Flow v2" and "Journey" sections the designer added.

## Open

- The flow starting points for prototypes must be added by hand in Figma (the bridge cannot set them).
- Not all older state boards carry the AI, Share and Save parts.

## Connects to

[[Headstart]] · [[Headstart Design Decisions]] · [[Headstart Lead Field Categories]]
