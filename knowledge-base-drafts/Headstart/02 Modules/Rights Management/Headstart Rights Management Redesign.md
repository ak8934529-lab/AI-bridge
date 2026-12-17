---
title: Headstart Rights Management Redesign
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-11-05
sources: ["Figma file: Rights Managment (WYesXLpv370H12fcLPrn8z), read 2026-10-27 to 2026-11-05", "Reviewer comments, 2026-11-05"]
generated: true
tags: [work, product, module]
---

# Headstart Rights Management Redesign

**In short:** Rights Management is role management: per role, an admin grants permissions to modules and sub-modules. The redesign replaces the page of 71 on/off switches with roles, per-action permissions, users and history, with confirmations. Two ideas are drawn; both are designed, neither is built, and the client has not approved either.

**Source:** Figma "Rights Managment". **Read on:** 2026-11-05. The page as it exists: [[Headstart Rights Management As-built]].

## Decisions

- Permissions per action (View, Create, Edit, Delete, Export) per sub-module. A draft matrix of the 71 menus, with merges, renames and four missing modules flagged, is the designer's working CSV; confirming it was waived (2026-10-27).
- Idea "Roles table" (direction C) and idea "Roles list and permission matrix" (direction A) are the two kept. Early exploration (A, B, C1, C2) is kept in a section called "3 directions".
- No delete-role on the page (reviewer thread, resolved). Saving asks for confirmation, then a toast "3 changes saved".

## Screens

- **Roles table:** roles table (Headstart table style), Edit access drawer, Create role drawer, Copy role drawer, Role pages with Permissions, Users and History tabs, System role (read-only), loading state, "confirm save" screens for the page and the drawer, "saved" end state. Section `13:118225`.
- **Roles list and permission matrix:** roles left with user counts, a role's matrix right, Role users, Role history, System role, empty state, drawers, delete dialog, "Review and save changes" dialog, loading state. Section `13:123571`.
- A clickable prototype of about 86 links per set (the flow start must be set by hand in Figma).

## Reviewer comments (2026-11-05, pinned in the Roles table section)

1. Design changing an existing user's role (Counsellor to Head Counsellor), and one Panelist assigned to more courses or schools. The designer said it is fine as it is.
2. Create role "needs to be discussed with the tech team, no provision as of now". See [[OQ-001 Headstart Create Role]].
3. Ask for confirmation before any change in role or configuration. Done: the two confirm screens and the saved state.

## Connects to

[[Headstart]] · [[Headstart Roles and Users]] · [[Headstart Design Decisions]]
