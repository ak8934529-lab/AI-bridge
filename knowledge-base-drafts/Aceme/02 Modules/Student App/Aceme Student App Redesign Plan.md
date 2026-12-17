---
title: Aceme Student App Redesign Plan
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-17
sources: ["Aceme dev student site, walkthrough 2026-12-17", "HTML mockup: Create Activity 8-step wizard (student-facing options), 2026-10-17"]
generated: true
tags: [work, product, module]
---

# Aceme Student App Redesign Plan

**In short:** A plan to redesign the student side of Aceme: fewer, clearer pages, a real result experience, a better counselling booking, labelled navigation and a mobile-first layout. This is a proposal from the designer's request on 2026-12-17; nothing is drawn yet. The test start (pre-exam checklist) has been seen; the in-test screens have not.

**Source:** the dev student site and the wizard's options. **Read on:** 2026-12-17. What exists today: [[Aceme Student App As-built]].

## 1. Problems to solve

| # | Finding | Effect on the student |
|---|---|---|
| S-01 | The five sidebar icons have no labels, tooltips or accessible names | A student must guess where each page goes |
| S-02 | My Tests repeats the dashboard's Active Tests | Two places for one list, and nothing else on the page |
| S-03 | My Results repeats Submitted Tests, with a disabled "Evaluation in progress" button | The page that should show results never does |
| S-04 | PYQ is blank, with no empty state or filters, and its title reads "Post Year Questions" (it should be "Past") | Looks broken |
| S-05 | Cards show "0 Marks" and "No access deadline" in tiny grey text | No sense of urgency or value |
| S-06 | Schedule Call: clipped date strip, three vague slots, a huge text box, no counsellor, no booking list | A student cannot tell what they booked or with whom |
| S-07 | Settings has two Save buttons and leftover template placeholders | Clutter; a form that looks unfinished |
| S-08 | Mobile is the desktop layout stacked | Most students will use a phone [Assumption] |
| S-09 | No notifications or "what is next" | Assigned tests can be missed |

## 2. Principles

1. **Mobile first.** Design 375 wide first, then 1366. Bottom tab bar on phones, labelled sidebar on desktop.
2. **One place per thing.** Tests (assigned, in progress, completed), Results (evaluated), Practice (PYQ), Counselling (calls), Profile. The dashboard summarises; it does not duplicate.
3. **Say what happens next.** Every card says its state and the next action: Start, Resume, Waiting for evaluation, View result, Book a call.
4. **Tenant branding by token.** The school logo and one primary colour are theme tokens; nothing else is hard-coded red.
5. **Reuse what exists.** Use the Aceme and Quizzy components we built where they fit; add the missing ones to a named components section ([[Aceme Design System]]).

## 3. Information architecture

| Nav item | Replaces | Holds |
|---|---|---|
| Home | Dashboard | A greeting, "Up next" test with its deadline, in-progress tests to resume, the next counselling call, latest result, school banners at the bottom |
| Tests | My Tests and Submitted Tests | Tabs: Assigned, In progress, Completed, Missed |
| Results | My Results | Evaluated results with score and status; pending ones say "Waiting for evaluation"; a result detail page |
| Practice | PYQ | Subjects, then papers; a designed empty state |
| Counselling | Schedule Call | Upcoming and past calls; the booking flow |
| Profile | Settings | Details, password, and later notification choices |

## 4. Screens to design (each at 375 and 1366)

1. Navigation: labelled sidebar (collapsed and open) and the phone bottom bar; header with school logo, bell and profile menu.
2. Home, with a first-time empty state.
3. Tests, with tabs and the states of a test card (Assigned, Not started with deadline, In progress, Completed, Waiting for evaluation, Result declared, Missed).
4. Test details and instructions (duration, questions, marks, rules, proctoring notice).
5. Results list, and Result pending.
6. Result detail: score and qualification status, section-wise marks, time taken, correct, wrong and not attempted, next step (book a counsellor).
7. Practice: subject list, paper list, empty state.
8. Counselling: upcoming and past calls; booking in three steps (date, time, topic), then a confirmation.
9. Profile: details and change password, one Save each, with validation.
10. System states: offline, session expired, no tests assigned, error.
11. Test-taking (after the walkthrough, see §6): pre-test system check and consent, in-test layout with timer and palette, resume after a break, submit confirmation, submitted. The wizard says what can be configured: proctored or not, devices, IP restriction, screenshots, resume limits, and exit behaviour ([[Aceme Create Activity Wizard Redesign]]).

## 5. Components

New or extended: test card (seven states), stat tile, tab bar, bottom tab bar, labelled sidebar item, bottom sheet and drawer (booking), date strip with fixed arrows, slot chips, score ring, section bar, empty-state block, banner carousel, toast. Reuse: Select, Button, Search, Chip, Tag, Progress bar, Navbar patterns from [[Aceme Design System]].

Student theme tokens (decided: per school, [[OQ-003 Aceme Student Theme per School]]): primary (red is the sample), primary tint, success, warning, surface, text, primary tint, success, warning, surface, text. Fonts seen: Inter and Poppins; the admin design uses Rubik, Inter and Roboto, so the student side needs its own type decision.

## 6. Phases

| Phase | Work | Waits on |
|---|---|---|
| 0 | Choose the Figma file and page (leaning: a new page in Quizzy); the AI Bridge plugin must be opened in that file | [[OQ-008 Aceme Student Figma Location]] |
| 1 | Theme tokens, navigation, test card component set | Phase 0 |
| 2 | Home, Tests, Results, Result detail (mobile then desktop) | decided: [[OQ-005 Aceme Result Visibility to Students]] |
| 3 | Counselling, Practice, Profile | decided: [[OQ-006 Aceme Counselling Booking Data]], [[OQ-007 Aceme PYQ Content Source]] |
| 4 | Test-taking flow | [[OQ-004 Aceme Test Taking Walkthrough]] |
| 5 | Prototype links, review, client pages | Reviews |

## 7. Decisions and open questions

Closed 2026-12-17 (the designer decided or delegated): [[OQ-003 Aceme Student Theme per School]] (per school), [[OQ-005 Aceme Result Visibility to Students]] (result shown once Declared, with section marks), [[OQ-006 Aceme Counselling Booking Data]] (day and period request, status visible), [[OQ-007 Aceme PYQ Content Source]] (PYQ is a view of past-year sections), [[OQ-009 Aceme Student Notifications]] (bell plus existing emails).

Open: [[OQ-004 Aceme Test Taking Walkthrough]] (in-test screens still unseen), [[OQ-008 Aceme Student Figma Location]] (plugin not connected).

## 8. Design reference

The designer said Quizzy was the basis of Aceme's design, so the student side takes its shapes from Quizzy and Aceme Designs: card radius about 22, the soft card shadow, lavender outlines on fields, chips, the Rubik and Inter type pairing, and the existing Select, Button, Chip, Tag and Progress components ([[Aceme Design System]]). Colour comes from the school theme tokens instead of the purple. The Quizzy file was read on 2026-12-17 and has a "Student Dashboard" page with the original student dashboard, login, signup and phone in-test frames; see [[Aceme Student App Build Plan]] section 2.

## Connects to

[[Aceme]] · [[Aceme Student App As-built]] · [[Aceme Student App Build Plan]] · [[Aceme Design System]]
