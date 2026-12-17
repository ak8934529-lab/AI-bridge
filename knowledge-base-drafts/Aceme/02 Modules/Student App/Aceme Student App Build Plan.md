---
title: Aceme Student App Build Plan
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-12-17
sources: ["Aceme dev student and admin sites, walkthrough 2026-12-17", "Figma file Quizzy, page Student Dashboard, read 2026-12-17"]
generated: true
tags: [work, product, module]
---

# Aceme Student App Build Plan

**In short:** The order in which the student-side screens are drawn in Figma, with what each step holds, the rules for working, and what is still blocked. It follows [[Aceme Student App Redesign Plan]] (the why and the screens) and uses the decisions closed on 2026-12-17. Nothing is drawn yet; this plan waits for the designer's approval, including creating the new Figma page.

## 1. Decisions this plan rests on

| Topic | Decision | Note |
|---|---|---|
| Theme | Set per school; the design uses theme tokens (logo, primary, primary tint). Red is the sample theme | [[OQ-003 Aceme Student Theme per School]] |
| Results | "Waiting for evaluation" until Declared, then the result with section marks | [[OQ-005 Aceme Result Visibility to Students]] |
| Counselling | Student requests a day and a period; the status is visible (Requested, Confirmed, Done) with reschedule and cancel | [[OQ-006 Aceme Counselling Booking Data]] |
| PYQ | A view of past-year sections: subject list, paper list, a real empty state | [[OQ-007 Aceme PYQ Content Source]] |
| Notifications | In-app bell plus the existing email templates; call booked and deadline reminder are proposals | [[OQ-009 Aceme Student Notifications]] |
| Reference | Quizzy was the basis of Aceme's design, so the student side takes its shapes from it | designer, 2026-12-17 |

## 2. What the Quizzy student dashboard showed

Read on the Quizzy page "Student Dashboard" (1366 x 768 frame, "Main Admin Dashboard" in the layer name). The live dev app has lost several things this design had.

| In Quizzy | In the live dev app |
|---|---|
| Navy sidebar with labels: Dashboard, My Results, My Tests, PYQ, Explore Virtual Tour, Settings; school logo at the top | Five icons with no labels |
| Test card with a subject tag (for example "Science"), "1 Hrs, 25 Marks, 30 Questions", a date window ("9 Oct, 9:00 to 11 Oct, 21:00") and a red Start Test | "0 Marks" and "No access deadline", no subject tag |
| Submitted tests with a navy "View Result" button | A disabled "Evaluation in progress" button |
| Incomplete Tests card showing a progress percentage | An empty "Great Job!" state |
| Navy counsellor card with Schedule Call; placement highlights column | Red counsellor card; banner carousel |
| Login and signup screens (login 1 and 2, Signup 2 to 5), a "Mobile Version" section, a "To do" section | Not seen (the session was signed in) |

The "Mobile Version" section on that page holds three phone frames of the **test-taking screen** (read 2026-12-17):

- Top bar: "Dashboard" and a countdown timer (00:59:05).
- A section card ("Section : Maths-12th") with a strip of numbered question buttons; the current one is red. A small arrow expands the strip.
- Question card: "Question 1", green "+5" and red "-1" chips (marks for right and wrong), a kebab menu with "Mark for review and Next" and "Clear Answer", the question text (with maths formulas), four radio options, and a full-width purple "Save & Next".
- Expanded palette: section tabs (Maths-12th, Chemistry 12th, Physics 12th, Quantitative Aptitude, English) and a legend with counts: Not Visited, Not Answered, Answered, Not Answered - to Review, Answered - to Review, each with a coloured dot and a bar.

These are drawn designs from Quizzy, not the live app; the live in-test screens were still not seen. They show the sections, review marks and marking scheme the in-test design must keep.

## 3. Where it is drawn

A new page "Aceme Student" in the Quizzy file, with its own components section first. Existing pages are not edited. [[OQ-008 Aceme Student Figma Location]] is still open until the designer confirms the new page.

## 4. Build order

Each step is built in small pieces, exported and checked, and shown to the designer before the next step.

| Step | Holds | Frames (375 and 1366 wide) |
|---|---|---|
| 1 Foundations | School theme tokens; labelled sidebar and a collapsed variant; phone bottom tab bar; header with bell and profile; test card with seven states (Assigned, Not started with deadline, In progress, Completed, Waiting for evaluation, Result declared, Missed) | components section |
| 2 Home and Tests | Home with a first-time empty state; Tests with tabs Assigned, In progress, Completed, Missed | 3 screens x 2 sizes |
| 3 Test flow already seen | Test details; the Pre-Exam Checklist redesigned, including the failed-microphone state; submit confirmation | 3 x 2 |
| 4 Results | Results list; waiting state; result detail (score, section marks, time taken, correct, wrong, skipped, "book a counsellor") | 3 x 2 |
| 5 Counselling | Upcoming and past calls; three-step booking; confirmation | 3 x 2 |
| 6 The rest | Practice (subjects, papers, empty state); Profile with one Save per form; bell panel; error and offline states | 5 x 2 |
| 7 In-test screens | Question, palette with the five states, timer, section switch, marking chips, resume, submit; start from the Quizzy mobile frames | 3 to 4 x 2, partly unblocked ([[OQ-004 Aceme Test Taking Walkthrough]]) |

About 20 screens, roughly 40 frames. Steps 1 to 6 do not depend on step 7.

## 5. Working rules

- Take card radius, shadow, lavender fields, Rubik and Inter, and the Select, Button, Chip, Tag and Progress components from Quizzy ([[Aceme Design System]]).
- Label anything not seen on the real app (for example what Declared reveals) as a proposal.
- After each step, send screenshots and wait for comments.
- Verify the Figma page id before every write. Never delete by top level, because the designer edits live.
- Keep Figma visible when exporting. The plugin hangs on large calls and on exports of covered windows.
- After each finished step, add it to the Aceme notes (local folder only).

## 6. Risks and blockers

| Item | Effect | Handling |
|---|---|---|
| Live in-test screens unseen | Step 7 starts from the Quizzy mobile frames; the live behaviour (resume, exit, submit) is unchecked | Designer records one run in their own Chrome, or names an unsecured test that needs no camera |
| Plugin hangs | Slows every step | One component per call; export one frame at a time |
| Figma view was switched to Student Dashboard to read the reference | The designer's view moved | Switch back to Aceme Designs (`40000798:1046`) |
| The dev site may hold test data only (for example "0 Marks") | Card values may be wrong in the design | Use realistic sample values; label them |

## 7. Approvals needed

1. The designer approves this order.
2. The designer allows creating the page "Aceme Student" in Quizzy.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]] · [[Aceme Student App As-built]] · [[Aceme Figma File]]
