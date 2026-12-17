---
title: Headstart Design System
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-15
sources: ["Figma files in Headstart Figma Files, read through the AI bridge Oct to Dec 2026"]
generated: true
tags: [work, product, design]
---

# Headstart Design System

**In short:** The look of Headstart as it is drawn in the Figma files: tokens, the components we reuse and the patterns for pages, tables, drawers and popups. Values are read off existing frames (the files have no variables and no text styles), so treat them as the observed standard, not a published one. Read this before drawing anything.

**Source:** Figma files, mainly the Referance page of "Lead extra field", the Headstart Library pages of "Credit Managment" and "Rights Managment", and "Activity stage". **Read on:** 2026-12-15.

## 1. Tokens

| Use | Value |
|---|---|
| Font | Noto Sans (Regular, Light, Medium, SemiBold, Bold). Chips and counters sometimes Roboto 11. Helvetica appears in the old imported "Lead Extra Fields" page; do not use it |
| Ink (text, headings) | `#092c4c`; page and drawer titles `#121828`; table body `#092c4c` |
| Blue (actions, links) | `#008be2`; alt `#039bdc`; strong `#0583d2` |
| Muted text | `#7b8ea3` / `#7e92a2` (table headers, counters); disabled `#9e9e9e` |
| Hairline / divider | `#eeeeee`; field stroke `#e6e8f0`; outlined chip stroke `#a8c9e5` |
| Selected row | `#eaf6ff` |
| Page background | `#fafbff` (panels `#e2ecf9` tint) |
| Chip, neutral | fill `#f1f4f7`, text `#404b52`, radius 12 |
| Chip, blue | fill `#cceeff`, text `#0583d2` |
| AND-selected teal | `#0fabbd` |
| Danger | `#d93025`; remove `#e06259` on `#ffdfdd` |
| Positive / negative status line | `#00ac4f` / `#d92d20` |
| Panel | white, radius 20, shadow `0 10 60 #e2ecf980` |
| Popup | radius 8, shadow `0 20 80 #092c4c40`, scrim `#092c4c73`; title Bold 20; padding 30 / 24; gap 16 |
| Scrim for dialogs (Rights Management) | `#00000066` (a lighter `#00000040` over a drawer) |

## 2. Page patterns

- **Screens are 1366 x 768 frames** with the left sidebar and the top bar kept. The sidebar is a component instance: never resize it, it stays 768 high even on tall frames.
- **Page header:** title and sub-title left (for example "User Access Control | User Manager"), toolbar right.
- **Panel card:** white, radius 20, title Bold 18 `#231f20` plus a light count such as "Total 17 Roles" (Light 14 `#9e9e9e`).
- **Toolbar group:** search icon button, "+ Create ..." primary pill, segmented toggle, download icon button. It is cloned whole; its inner search button is offset and clips if resized.
- **Table (the "Headstart table"):** header Medium 16 `#7e92a2` with the library sort icon, body Regular 14 `#092c4c`, rows 52 to 73 high with `#eeeeee` separators, plain-text cells, pencil edit icons, status chip "Active", pagination with a row selector. Prefer a list plus detail cards over very wide matrices.
- **Drawer (side panel):** bare glyphs only. Back = `arrow_back_ios` 8 x 13, close = a plain X, no border, dark navy; title Medium 18 `#121828`; outlined r8 light-blue inputs; switches; footer with Cancel (outlined pill) and the primary pill.
- **Popup (centred dialog):** as the Create Activity drawer: Bold 20 title, 14 `#1c1b1f` labels, one centred blue button. Dialogs that confirm danger use the "Failsafe" look.
- **Form fields:** Material 3 outlined, height 40, stroke `#e6e8f0`, radius 6, floating label 11 px `#8e8e93` on a white patch. Read-only fill `#f5f6f8`, text `#9e9e9e`.

## 3. Components to reuse

These are library components in the Figma files. Ids differ per file, so find them by name inside a section, never across a whole page.

| Component | Notes |
|---|---|
| Button "Filter" set | Variant `1` = outline pill, `2` = solid. Text layer holds the label; hide the `icon` layer |
| Select / dropdown | Variant "Component 500" with the text layer overridden |
| Switch | on and off variants; the off variant is not always usable, so some screens use a drawn switch |
| Checkbox, radio | Library checkbox on/off; radio set |
| Segmented button | 4 segments; hide the 4th to show 3 |
| Tabs, pagination, sort icon, pencil | Library |
| Failsafe dialog | Cloning glitches when resized; rebuild from its parts |
| Details panel ("Component 409") | Lead profile panel variants; a clone cannot be edited, rebuild the panel when its content changes |

## 4. Where a component is missing

If a component is missing, stop and ask; do not invent one (the team's standing rule). Where a pattern has no component in the library today (cards, chips, outlined fields on popups), the screens use plain frames built with the tokens above, and that is called out in the screen's note.

## 5. Language

Sentence case on labels. Client-facing names are idea names, not direction letters. Spell module names as the product does ("Report And Analytics" in the product is a known typo; the designed screens use "Reports and analytics").

## 6. Checklist before a screen is done

1. Every control is a library instance, or a frame built from the tokens and named in the note.
2. Header, drawer and dialog follow §2.
3. Numbers on the screen add up (the team's reviewers judge "logic" first).
4. Nothing added to the user's own toolbar; nothing of theirs reverted.
5. Exported and looked at, with Figma in front.

## Connects to

[[Headstart]] · [[Headstart Design Decisions]] · [[Headstart Figma Files]]
