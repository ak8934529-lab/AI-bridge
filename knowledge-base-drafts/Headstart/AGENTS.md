---
title: Headstart AGENTS
type: work
doc_type: standard
status: active
review: draft
created: 2026-12-17
generated: true
tags: [work, product, standards]
---

# AGENTS (Headstart)

These add to Common's `AGENTS.md`; they may tighten a rule and say so here, never loosen one.

## Reads

- Common
- Shared topics: none confirmed. ⚠ needs decision: [[Education Domain]] would fit (admissions, colleges); it is listed in the Shared index for SMS and SMS UPUMS only, so its `used_by` must change first.
- This folder, starting at [[Headstart Agent Context]]
- The code: none in iqsandbox. When a note and the live stage app disagree, the live app wins and the note gets a dated addendum.

## This product's own rules

- Ids: `PRD-NNNN`, `FRD-NNNN`, `ADR-NNN`, `OQ-NNN`. Allocate by listing the folder, never by memory. The highest `OQ-` today is in `07 Decisions/Open/`.
- New notes start their name with "Headstart" unless they are an id note (`OQ-001 Headstart Create Role`), so names stay unique across `10-Work`.
- Every "exists today" claim names the date it was read and where (live stage page, Figma file, KB article). A design is not a built feature: say "designed" or "proposed" for Figma work.
- Figma ids (`1:3`, `52790:111748`) are only stable inside one file; always write the file with them.
- **No credentials.** The knowledge base and stage site have demo logins; they never go in a note. People are counted or named by role, not by name.
- Client-facing names: screens shown to the client carry idea names, never direction letters (A, B, C). Keep that in any note that quotes screen titles.
- Stricter than Common: a note that describes a Headstart screen cites the Figma frame or the live URL it was read from.

## Design working rules (from the designer's reviews)

The rules the team enforces, with their source, are in [[Headstart Design Decisions]]. In short: reuse the Headstart component library and never draw custom controls; check an original Headstart screen for the standard before drawing; never invent or change toolbars; never revert what the designer edits by hand in Figma.

## Agents and skills

This product has none of its own in the repo. Figma work is driven through the Figma AI bridge; its setup notes are in the designer's own memory, not in the repo. Common's [[Agents and Skills]] indexes the repo's agents.

## Connects to

[[Headstart]] · [[Headstart Agent Context]] · [[Headstart Glossary]]
