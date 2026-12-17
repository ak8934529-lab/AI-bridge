---
title: Aceme Figma File
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-10-19
sources: ["Figma file Quizzy, read through the AI bridge, 2026-10-19"]
generated: true
tags: [work, product, design]
---

# Aceme Figma File

**In short:** One Figma file, "Quizzy" (Starter plan), holds Aceme's designs. The page "Aceme Designs" is the style reference and now carries five added sections. Ids are valid only in this file; ⚠ the file key was not recorded, add it.

## Page "Aceme Designs"

Existing content spans x 0 to 26787 and y 0 to 13751 and was never edited. New work sits to the right of it, each HTML in its own section.

| Section | Position | Holds |
|---|---|---|
| Results & Insights | x=28300, y=40, 5178 x 2036 (id `40000800:51736`) | 6 screens ([[Aceme Results and Insights Redesign]]) |
| Results & Insights – Components | x=28300, y=3704 (id `40000803:59705`) | 17 components |
| Create Activity – Components | x=30000, y=3704 | 19 components |
| Create Activity – 8-step wizard | x=34000, y=0 | Faithful copy, 10 frames |
| Create Activity – 8-step wizard (revamp) | x=38000, y=0 | Revamp, 10 frames |
| Menu-closed twins | Results at (28300, 9000); wizard at (34000, 7600); revamp at (38000, 6900) | 26 frames in all |
| Step form – 5 samples | (51400, 8138) | Five layouts of Step 3 |

## Component ids worth knowing

| Component | Id |
|---|---|
| Sidebar (12 variants) | `40000798:19978`; Campaign Manager `40000798:21089`; collapsed (Variant8) `40000798:20495` |
| Navbar (original) | `40000798:8746` |
| Select (Component 219, closed variant) | `40000798:23072` |
| Download button (Component 220) | filled `40000798:23291`, outlined `40000798:23305` |
| Kebab (Component 529) | variant `40000798:25079` |
| Toolbar search | `40000798:28591` |
| Button (Filter set) | `25:6039` filled, `25:6040` outlined |
| Popover menu | `40000798:25060` (3 fixed items; clone, do not instance) |
| "Lead Metrics" card (Quiz set, Dashboard Dump page) | `40000141:11330` |
| Create Activity drawer ("List dialog") | `40000798:16821` |
| Checkbox cell (Component 518) | on the Aceme page |

The generator scripts and state files (`gen3.js`, `gen_wiz.js`, `gen_rev.js`, `comps.json` and others) lived in a session scratchpad and may be gone; rebuild from the tokens in [[Aceme Design System]].

## Working with the file

- Add new frames beside existing ones; do not edit existing designs unasked.
- Keep Figma visible when exporting; covered windows hang `export_frames`.
- The designer selects frames to point at what they mean: read the selection first. When they say "nothing is selected", decide yourself.
- The designer marks things with circles on screenshots; read the image closely.
- The file is on the Starter plan with a small REST quota: use the bridge for reads and renders.

## Connects to

[[Aceme]] · [[Aceme Design System]] · [[Aceme Design Delivery Log]]
