---
title: Headstart Design Decisions
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
generated: true
sources: ["Designer's reviews and instructions, 2026-10-24 to 2026-12-15"]
tags: [work, product, design]
---

# Headstart Design Decisions

**In short:** Decisions the designer made, and rules the reviews taught, while redesigning Headstart screens. They are the designer's calls, recorded as given; an agent proposes new ones, it does not add to this list on its own. Dated; newest last within a group.

## Working rules

| Rule | Why | Date |
|---|---|---|
| Reuse the Headstart components; never draw tabs, toggles, pills or selects | Drawn controls were rejected twice | 2026-10-26 |
| Look at the original Headstart panels before drawing a new one | Advance filter v1 and v2 were called "very bad" and "very illogical" | 2026-11-25 |
| Reviewers judge logic first: every sample shows the same filter and keeps table data consistent with the chips | Same | 2026-11-25 |
| Drawer headers use bare glyphs (back, close), no boxed icon buttons | "We don't use buttons like this, see standard" | 2026-10-27 |
| Never add or alter buttons in the user's toolbar | Invented "..." and "+" buttons were removed | 2026-12-01 |
| Keep the user's original single-row toolbar untouched; narrow the docked panel rather than reflow the toolbar into two rows | The two-row toolbar was rejected ("I don't want 2 rows") | 2026-12-01 |
| Redesign in the style of the Activity Manager when asked to "do it properly" | The first Lead Extra Fields attempt (old table plus a column) was rejected | 2026-12-15 |
| Wide matrices read badly; use a list plus detail cards | Credit Manager Limits page | 2026-11-17 |
| No direction letters or "client review" in names the client sees | Client-facing cleanliness | 2026-10-27 |
| Do not redesign what the designer marked "fine as it is" | Reviewer comments 1 and 2 on Rights Management | 2026-11-05 |

## Product decisions

| Decision | Module | Date |
|---|---|---|
| Permissions are per action: View, Create, Edit, Delete, Export, per sub-module; "Create X" menus fold into their parent's Create | Rights Management | 2026-10-27 |
| Roles table direction ("C") chosen; roles list with matrix ("A") kept as the second idea | Rights Management | 2026-10-27 |
| Saving a role change asks for confirmation, then shows a "changes saved" toast, not a banner | Rights Management | 2026-11-05 |
| No delete-role provision on the page (a reviewer thread, resolved) | Rights Management | 2026-11-05 |
| Credits are allocated from a wallet into categories; no bank or payment on the page | Credit Manager | 2026-11-17 |
| Credits move between categories only by returning to the wallet, then allocating again; no "Move credits" screen | Credit Manager | 2026-11-17 |
| OCR is an AI module, not a credit category | Credit Manager | 2026-11-17 |
| One Edit limits panel with a switch (Categories / AI modules), not two panels | Credit Manager | 2026-11-17 |
| Rate card shows behind an (i) popover, read-only | Credit Manager | 2026-11-16 |
| Docked AI filter panel (not an overlay), narrowed so the user's own single-row toolbar stays visible up to Clear All | Advance Filter | 2026-12-01 |
| The 2A drawer layout was chosen for the advance filter | Advance Filter | 2026-11-25 |
| Icons final: single-user glyph for Lead, user-check glyph for Application; "Applicants" renamed "Applications" | Search | 2026-10-26 |
| Lead verification shown as a 3 px green or red line on the row's left edge | Search | 2026-10-26 |
| Create and edit activities and dispositions are popups over the settings list; rename by pencil and inline field | Activity Manager | 2026-12-07 |
| Categories and fields live on one page: no Fields / Categories toggle; Add Category asks for the name only | Lead Field Categories | 2026-12-15 |

## Connects to

[[Headstart]] · [[Headstart Design System]] · [[Headstart Design Delivery Log]]
