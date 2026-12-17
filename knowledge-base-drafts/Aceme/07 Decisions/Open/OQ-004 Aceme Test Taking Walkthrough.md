---
title: "OQ-004 Aceme Test Taking Walkthrough"
type: work
doc_type: decision
id: OQ-004
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, aceme, decision]
---

# OQ-004 Aceme Test Taking Walkthrough

**In short:** May we walk through the test-taking flow on the dev site, or will someone supply screens?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Phase 4 test-taking flow |

## Context

The walkthrough stopped before "Start Test" because starting may use up the student's attempt. Instructions, system check, the in-test layout, resume, submit and exit have not been seen.

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Start the assigned dev test as a throwaway attempt | Real screens | May consume an attempt; a dev account is needed that can be reset |
| B. The developer supplies screenshots or a recording | No risk to data | Slower; may miss states |

## Recommendation

[Proposal] B first; A only if the developer says the attempt can be reset.

## Decision

Open.

## Update (2026-12-17, generated)

The designer authorised starting the assigned dev test. I started it. The page opened at `/student/tests/<id>/instructions` and showed a "Pre-Exam Checklist" with three steps: Test Internet Speed (progress, then download, upload and latency), Test Microphone, Test Camera. Continue stays disabled until all three pass. The speed check passed; the microphone check failed because the browser pane blocks camera and microphone, so I could not go past it. Opening `/student/tests/<id>/run` directly showed only "Resuming test..." with a video-call (Agora) connection in the console, which suggests this test is proctored by live video [Unverified].

The test did not move to "Incomplete Tests" afterwards, so no attempt seems to have been used.

Found later the same day: the Quizzy page "Student Dashboard" has a "Mobile Version" section with three drawn phone frames of the in-test screen (timer, section and question strip, question card with +5 and -1 chips, a menu with "Mark for review and Next" and "Clear Answer", "Save & Next", and an expanded palette with five states). See [[Aceme Student App Build Plan]] section 2. These are designs, not the live app.

Still unseen on the live app: the in-test layout, submit, and exit. Next step: the designer runs the test once in their own Chrome and sends screens or a recording, or confirms an unsecured test that needs no camera (the admin lists "B.Tech (non-secured)", so such tests exist).

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
