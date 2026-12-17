---
title: Aceme Results and Insights Redesign
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-10-19
sources: ["HTML mockup: AceMe Create Activity Wizard and Results and Insights (title: AceMe Results and Insights), 2026-10-19", "Figma file Quizzy, page Aceme Designs"]
generated: true
tags: [work, product, module]
---

# Aceme Results and Insights Redesign

**In short:** Results and Insights is where results are viewed by activity or by club, with drill-down tables and a row-actions menu. The mockup was converted into six Quizzy-style Figma screens, built from a small component library made for the purpose. Designed, not built.

**Source:** the HTML mockup (a bundled React page, five views plus an actions menu) and the Figma file. **Read on:** 2026-10-19.

## Screens (section "Results & Insights" on Aceme Designs, 5178 x 2036 at y=40)

1. By Activity (table; activities with campaign, category, submitted, evaluated, pending counts)
2. Activity Detail (tags, table of students with total and awarded marks, evaluator, completed on, evaluated on, status)
3. By Club
4. Club Detail
5. Row actions menu (four actions; the library menu had three, so it was cloned and extended)
6. A scrolled-right state of a table showing the section-mark columns

The By activity / By club switch is always at the top right of the first row of the content area. A Home screen with two landing cards existed in the mockup and was removed: the designer said it did not make sense, so the module starts at By Activity.

Every screen also exists with the menu closed (collapsed sidebar), in the section "Results & Insights (menu closed)".

## Behaviour from the mockup

- Filters: All campaigns, category, all statuses (for example Pending evaluation, Result declared), search.
- Export Excel on tables.
- A selected row (the one whose actions menu is open) highlights the whole row.

## Components built for it (section "Results & Insights – Components", 17)

Segmented toggle, Select, Button, Search, Chip, Tag, Table header cell, Table cell, Menu item, Result actions menu, Stat card, Icon card (now unused), Accordion header, Breadcrumb, Progress bar (21 variants), Navbar (Depth 1 to 3, with the breadcrumb inside it). Quizzy had no table, card, chip or accordion components before. See [[Aceme Design System]].

## Connects to

[[Aceme]] · [[Aceme Design Decisions]] · [[Aceme Figma File]]
