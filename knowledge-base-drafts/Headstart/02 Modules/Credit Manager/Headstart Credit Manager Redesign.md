---
title: Headstart Credit Manager Redesign
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-11-17
sources: ["Figma file: Credit Managment (DYfsoR2Kj4yxmItj0UDj1x), read 2026-10-26 to 2026-11-17", "Reviewer comments, 2026-10-28 to 2026-11-06"]
generated: true
tags: [work, product, module]
---

# Headstart Credit Manager Redesign

**In short:** Credit Manager shows a college's prepaid credits: what is in the wallet, what is allocated to Email, SMS, WhatsApp, AI Utilisation and Voice Blast, what each user consumed, and the limits. The redesign is a 12-screen journey that treats credit management as allocation from a wallet. Designed, not built; sample numbers are made up and must agree across screens.

**Source:** Figma "Credit Managment". **Read on:** 2026-11-17 (state check 2026-11-16).

## Model

- Wallet = credits not yet allocated (450K in the samples). Allocate wallet credits into a category; return credits from a category to the wallet. There is no bank account or payment on these screens and no category-to-category move.
- Categories: Email, SMS, WhatsApp, AI Utilisation, Voice Blast. OCR is an AI module; the AI modules are Calling, AI reports, Data segments, OCR, Spam Score, Template.

## Screens (section "Credit Manager · Journey" `52793:36324`, Page 1)

Overview (credits by category strip, runway, top consumers, where credits sit, credit logs), Allocate credits in four steps (choose category, amount, review, done), Ledger, Limits (master and detail: users list left, selected user's usage and limits right, filters by role and user), Edit limits panel (one panel, a switch between Categories and AI modules), Transaction details, Return to wallet, Set alert, Email category page and its read-only rate card popover. 37 prototype links, all click-tested on 2026-11-16.

## Reviewer comments (open, all pinned on the original frames)

1. Can credits move from SMS to OCR or another category. Answered by the allocation model, no move screen (designer decision 2026-11-17).
2. Add logs to the page. Done on the new design.
3. Add a consumed number per section. Done ("xx used" on tiles).
4. The rate card is view-only: show it behind an (i). Done.
5. The layout is complicated; re-attempt in the style of Rights Management, one screen. Not done: see [[OQ-003 Headstart Credit Manager One Screen]].

## Known inconsistencies in the samples

The Ledger strip (Allocated 120K, Consumed 96K) was later changed to lifetime numbers (2880K, 380K); the Overview strip shows left and used per category. Some drawer backdrops still show the old Overview legend. Sample numbers are placeholders, not data.

## Connects to

[[Headstart]] · [[Headstart Design Decisions]] · [[Headstart Figma Files]]
