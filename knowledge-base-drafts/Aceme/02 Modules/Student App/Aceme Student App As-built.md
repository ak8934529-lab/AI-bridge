---
title: Aceme Student App As-built
type: work
doc_type: as-built
status: active
review: draft
created: 2026-12-17
verified: 2026-12-17
generated: true
tags: [work, product, module]
---

# Aceme Student App As-built

**In short:** What the Aceme student site showed on the dev environment on 2026-12-17, read in the browser without starting a test or saving anything. It is a snapshot of a dev tenant with test data; recheck before relying on a count or a label. The redesign plan is [[Aceme Student App Redesign Plan]].

| | |
|---|---|
| Code | none in iqsandbox |
| Version | dev environment, 2026-12-17 (`dev-client13` host, one school tenant) |
| Demo path | sign in as a student on the dev client site; the five pages below |
| Not seen | the in-test screens, a declared result, the login page (the session was already signed in) |

## Built (as seen)

| Page | Route | What it shows | Note |
|---|---|---|---|
| Dashboard | `/dashboard` | Active Tests cards (type icon, "Assigned" chip, title, "1 Hr, 0 Marks, 20 Questions", "No access deadline", Start Test); Incomplete Tests (empty state "Great Job!"); Talk to your counsellor with Schedule Call; Submitted Tests ("Completed" chip, disabled "Evaluation in progress"); a placement banner carousel with three dots | Two columns on desktop; stacked on mobile |
| My Tests | `/my-tests` | The Active Tests cards again, then "You've seen all your tests" | Duplicates the dashboard section |
| My Results | `/my-results` | The submitted cards again, with a disabled "Evaluation in progress" button, then "You've seen all your results" | No scores shown |
| PYQ | `/pyq` | A blank page under the heading "Post Year Questions"; text only "No subjects found for this category" | No empty state design, no filters |
| Settings | `/settings` | A profile card and "User Settings": Name, Last Name, Email, phone with +91, Save changes; Change Password: current, new (min 8), confirm, Save changes | Placeholder text is leftover template data |
| Schedule Call | drawer on the dashboard | A seven-day date strip with arrows, "Select a time slot" with Morning, Afternoon, Evening, a large "Query Description" box, Cancel and Confirm | The date strip is clipped at the right edge |

## Test start (seen 2026-12-17, with the designer's go-ahead)

Start Test opens `/student/tests/<id>/instructions`, titled "Pre-Exam Checklist" ("Complete all checks to proceed"), a purple header card on a plain page (not the school red). Three round steps joined by lines: Test Internet Speed, Test Microphone, Test Camera, each with a state (Click to test, Testing, Completed, Failed). The speed step shows a progress bar and download, upload and latency. A failed step shows a red box with the reason ("Microphone access denied. Please allow in browser settings.") and "Click to retry". Cancel and Continue at the bottom; Continue is disabled until all pass. The test route is `/student/tests/<id>/run` ("Resuming test..."); the console shows a live-video connection (Agora) and a fullscreen request, so proctored tests are likely video-based [Unverified]. The in-test screens were not reached because the browser pane blocks camera and microphone ([[OQ-004 Aceme Test Taking Walkthrough]]).

## Result lifecycle (read from the admin app)

Admin Results & Insights lists activities; one activity shows "1 of 2 students attempted", and tabs All, Pending, Evaluated, Declared with counts, and per student: submitted time, per-section score ("out of 0" in dev), status ("Pending evaluation") and an Evaluate action. So a result goes Pending evaluation, Evaluated, Declared. The student's "Evaluation in progress" button matches the first state. Email templates exist for assignment and for "Your Assessment Result Has Been Declared".

## Related admin facts

- Question Database sections include past-year papers by name ("Physics - JEE - Mains - PYQ", "SSC-English ( PYQ )"), which is likely the source of the student PYQ page.
- Scheduled Calls (admin) was empty in dev; it has no columns to read.
- Settings has Banner Configuration (likely the student banner carousel), Report Configuration, Program Configuration (programs with placements and salary ranges), General Settings (notifications) and Permission Control.

## Layout and style (read from the page)

- A left icon sidebar of five items (dashboard, results, tests, PYQ, settings) with no text labels, tooltips or accessible names. On a narrow screen it becomes a hamburger menu.
- The header carries the page title and the user's initials, name and a menu arrow. The school logo and name sit at the top of the sidebar ("International School of Business & Research", with a university line).
- Primary colour red (about `#E25048` on the buttons), with a pink tint for chips and the empty state. Fonts Inter and Poppins. The browser title is "AceMe - AI based smart Assessment Platform", then the school name once loaded.
- Cards are white with a soft shadow and rounded corners. Chips: "Assigned" and "Completed" in a tinted red.

## Known gaps

- No deadlines, countdown or reminder on test cards. Every card reads "0 Marks" (dev data or a missing field) [Unverified].
- A completed test never leads to a result. There is no score, no section breakdown and no counsellor follow-up.
- PYQ has no content in this tenant.
- No notifications, no profile completeness, no upcoming-call view.
- Mobile reuses the desktop layout.

## Change log

- 2026-12-17: created from a read-only walkthrough on the dev site.
