---
title: Aceme Design System
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-10-19
sources: ["Figma file Quizzy, page Aceme Designs, read 2026-10-19"]
generated: true
tags: [work, product, design]
---

# Aceme Design System

**In short:** The Quizzy look as drawn on the "Aceme Designs" page: tokens, layout, and the components added for the Results and Create Activity work. The file has no variables and no text styles (only one gradient style "Graident" and five shadow styles), so values are read off frames. Read this before drawing anything for Aceme.

**Source:** Figma "Quizzy". **Read on:** 2026-10-19.

## 1. Tokens

| Use | Value |
|---|---|
| Fonts | Rubik (titles, Regular and Medium), Inter (tables and body), Roboto and Roboto Mono (numbers), Noto Sans (form fields, size 10) |
| Primary | `#6a5ae0` (search outline, "+" button, Save); navy `#3b3d90` (sidebar fill, View Result button) |
| Lavender | `#b6aeff` (field outlines, table header line); row lines light lavender; selected row `#f3f1ff`; extra-columns panel `#d2cdf638` |
| Text | headings `#0c092a`; table header `#302f2f`; table body `#333333`; secondary `#6b6a7e` (was `#858494`, darkened for contrast) |
| Chips | lavender `#6a5ae038`, pink `#d0004b38`; Roboto 11 |
| Other | light blue `#c4d0fb`, red `#cb282d`, card stroke `#efeefc` |
| Card | white, radius about 21.8, padding about 21.8, shadow style "shadow" (5.5 / 5.5 / 49, spread 6.8, `#150e4914`) |

## 2. Layout

- Screens are 1366 x 768. The Sidebar component is 180 wide (collapsed variant 61, icons only). The Navbar is 1186 x 71, white, with the shadow; with the menu closed content starts at x=88 and is 1250 wide.
- Content starts at x=207, y=99, width 1131, with a gap of 20.
- Navbar: Title block (title plus a nested breadcrumb), Profile. The breadcrumb sits inside the navbar under the title and takes no content space.
- The By activity / By club switch sits at the top right of the first row of the content area.

## 3. Tables

Plain header with no tint: Inter Medium 13 `#302f2f` with a lavender `#b6aeff` line under it; lavender row lines; names in Inter Medium 13 without underline; numbers in Roboto Mono. A selected row is tinted across the whole row, with sticky cells taking the same fill. No checkbox column unless asked (Component 518 is the checkbox cell).

## 4. Forms

Quizzy form style comes from the "Create Activity" drawer: outlined `#b6aeff` fields, radius 8, Noto Sans 10 text, the Switch component (Default is off, `1\` is on), box components for checkbox and radio. Search: outline `#6a5ae0`, radius 7, 135 x 33; filter button 35 x 33, radius 9.

## 5. Components

Existing in Quizzy: Sidebar (12 variants: Default, Lead Manager active and open, Settings, collapsed, Test Manager and open, Dashboard, User Manager, Campaign Manager and open, Scheduled Calls), Navbar, Select (Component 219), Download button (Component 220), kebab (Component 529), Button (Filter set), the "Lead Metrics" card in the Quiz set (fixed-size).

**Quizzy had no** table, card, chip, accordion, stepper or menu components. They were built in two sections: "Results & Insights – Components" (17: Segmented toggle, Select, Button, Search, Chip, Tag, Table header cell, Table cell, Menu item, Result actions menu, Stat card, Icon card, Accordion header, Breadcrumb, Progress bar, Navbar, and the row highlight) and "Create Activity – Components" (19 form components, a Step tab, a Step section header, a Radio card). Component ids are in [[Aceme Figma File]].

## 6. Rules and pitfalls

- Resizing a layer inside an instance silently does nothing through the bridge: use variants for sizes. Instance text is overridden by layer name (Label, Text, Title).
- After a failed `build_from_spec`, look for orphan frames in the target section.
- `dump_tree` on the whole Aceme page fails because one component set has errors; dump frame by frame.
- Exports hang when the Figma window is covered; keep it visible.

## Connects to

[[Aceme]] · [[Aceme Design Decisions]] · [[Aceme Figma File]]
