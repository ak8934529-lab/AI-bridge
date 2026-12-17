---
title: Headstart Figma Files
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-15
sources: ["Figma files, read through the AI bridge and REST comments, Oct to Dec 2026"]
generated: true
tags: [work, product, design]
---

# Headstart Figma Files

**In short:** The Figma files that hold Headstart design work, what is on each page, and the node ids to start from. Ids are only valid inside their own file. The designer edits these files by hand while work goes on, so find nodes by name before trusting an id.

| File | Key | Holds |
|---|---|---|
| Lead extra field | ⚠ not recorded | Lead field categories and Lead Details journey; the **Referance** page (reusable pages and components) |
| Activity stage | `626P2LqFjF7i1QtkqR40XG` | Activity tab, activity settings, journey pages |
| Advance Filter | `VXtn6l9Eqnhu9nqeHGdxx3` | Advanced filter redesign, AI filter journey |
| Search Design | `1hKU1UAEOMRIQH0fV14GUD` | Global search results |
| Credit Managment | `DYfsoR2Kj4yxmItj0UDj1x` | Credit Manager redesign; Page 3 is the Headstart library |
| Rights Managment | `WYesXLpv370H12fcLPrn8z` | Rights Management directions; "Headstart Library" page |

The spellings "Managment" and "Referance" are the files' own.

## Lead extra field

- Page **Designs** (`1:10412`) and page **Referance** (`0:1`).
- Referance holds: Settings Activity redesign frames in band `1:5682` "Stage 3 - Configure activities (new)" (`1:5683`, `1:6928`, `1:7165`, `1:5898`); lead profile frames, the latest style being `1:27344` "Dashboard - Activity tab"; sections `1:4985` Configuration, `1:13067` Lead Manager, `1:16882` Components (includes Component 409 `1:19383`, the Details panel variants, and the Create Lead and Add Payment popups).
- Reused components: Filter button set `1:12`, Switch `1:1914`.
- Designs page, section `1:52830` "Previous designs" (the four old frames) and `1:52831` "Lead Extra Fields" (blank copy of the old page).
- New work 2026-12-15, two sections of 1366 wide frames: `4:26610` "Settings - Lead Extra Fields" (6 frames: `4:20829`, `4:21996`, `4:22416`, `4:22836`, `4:23257`, `4:23689`) and `4:26611` "Lead Manager - Lead Details" (5 frames: `4:24250`, `4:24878`, `4:25573`, `4:26047`, `4:26548`). See [[Headstart Lead Field Categories]].

## Activity stage

- Page `0:1`; Lead Manager section `1:3007`, Configuration section `2:21051`. Activity Journey page `40000008:24229`; Stage 3 band `40000034:25045`. Details and ids in [[Headstart Activity Manager Redesign]].

## Advance Filter

- Pages: Page 1 (pasted Headstart library: sections `Lead Manager` `8:5035`, `Selection Procedure` `8:20365`), "Redesign samples" (`7:581`, five stacked sections `38:48562` to `38:48566`), "Other samples" (`18:47221`). AI journey section `131:63676`. See [[Headstart Advance Filter Redesign]].

## Search Design

- Main section `39:21726` on Page 1; Page 2 is off limits. Backup of five edited frames in section `117:19481` "Backup — before comment fixes (26 Oct)". Frames: `43:26534` typing results, `39:18660`, `39:25878` masked results, `43:27729` Calling Summary, `104:16979` start state.

## Credit Managment

- Page 1: original section `52763:2684` (do not touch), "Credit Manager · Journey" `52793:36324` (12 redesigned screens, Overview `52793:28861`). Page 2 holds the earlier sample sections. Page 3 `52790:13384` is the Headstart library. See [[Headstart Credit Manager Redesign]].

## Rights Managment

- Page 1: "3 directions" `6:87283`, and two review sections "Roles table" `13:118225` and "Roles list and permission matrix" `13:123571`. Page "Headstart Library" `4:2` must stay (instances depend on it). See [[Headstart Rights Management Redesign]].

## Working with the files

- Never delete by `topLevel`; the open page follows the designer. Verify the page id before every write.
- Reviewers pin comments on frames: never delete or rebuild a pinned frame; add new frames beside it.
- The designer resolves comment threads themselves.

## Connects to

[[Headstart]] · [[Headstart Design System]] · [[Headstart Design Delivery Log]]
