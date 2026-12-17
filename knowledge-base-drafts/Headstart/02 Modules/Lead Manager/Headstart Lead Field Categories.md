---
title: Headstart Lead Field Categories
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-15
sources: ["KB article: Lead field categories and Lead Details redesign (hscrm.gotofix.org/kb/articles/lead-field-categories-and-lead-details-redesign), read 2026-12-15", "Figma file: Lead extra field, Designs page"]
generated: true
tags: [work, product, module]
---

# Headstart Lead Field Categories

**In short:** Lead fields are grouped into named categories, set up in Settings and shown as collapsible cards on the lead's Lead Details tab, edited in one popup. This note summarises the knowledge-base spec and the Figma redesign of it (2026-12-15). The KB article is the spec; this is not a copy.

**Source:** KB article (public KB, not a PRD); Figma file "Lead extra field". **Read on:** 2026-12-15.

## The spec in brief

- A category is a named, ordered group of fields, configured per college. Each field belongs to exactly one category. Names are unique, up to 90 characters.
- System categories (Basic Information, Other Details, Ungrouped) can be renamed and reordered, not deleted. Other Details is the default home for fields of a deleted category; Ungrouped holds fields with no category.
- Deleting a category requires choosing where its fields move. Moving a field never changes its key or stored values.
- Field key is read-only on edit. CSV column stays `extra_<field_key>`.
- Lead Details: one collapsible card per category with a "2 of 4" filled count, two columns, N/A for empty values; empty categories are hidden.
- Edit Details is a popup: categories left, fields right, one Save for all categories; confirm on Cancel, close or Esc when anything changed; a validation error marks its category and focuses the first invalid field; header and footer fixed; full screen on mobile; existing edit permissions and the phone and email locks apply.

## What we designed (11 frames, Figma "Lead extra field", Designs page)

| # | Frame | Id |
|---|---|---|
| 1 | Settings: categories and fields on one page (categories list left with All fields, drag to reorder; fields of the selected category right; Add Category and Add Field) | `4:20829` |
| 2 | Add Category popup, name only | `4:21996` |
| 3 | Rename Category popup | `4:22416` |
| 4 | Delete Category popup: "Move fields to", default Other Details | `4:22836` |
| 5 | Add Field popup, with a required Category | `4:23257` |
| 6 | Edit Field popup, key read-only | `4:23689` |
| 7 | Lead Details as category cards | `4:24250` |
| 8 | Edit Details popup | `4:24878` |
| 9 | Edit Details, validation error | `4:25573` |
| 10 | Edit Details, discard changes | `4:26047` |
| 11 | Edit Details on mobile, full screen (375 x 812) | `4:26548` |

Sections: `4:26610` "Settings - Lead Extra Fields" and `4:26611` "Lead Manager - Lead Details". Style: the Activity Manager two-pane pattern ([[Headstart Activity Manager Redesign]]).

## Decisions

- Categories and fields are one page; no toggle. Add Category asks for the name only (designer, 2026-12-15).
- The first attempt (old table plus a Category column) was rejected as not a redesign.
- The Details panel is rebuilt as frames because the Component 409 instance cannot be edited.

## Not designed

The article also says upload mapping, advanced filters and the lead table column picker list fields under category headings. They have no screens yet. See [[OQ-002 Headstart Category Headings in Other Views]].

## Connects to

[[Headstart]] · [[Headstart Glossary]] · [[Headstart Figma Files]]
