---
title: "OQ-006 Aceme Counselling Booking Data"
type: work
doc_type: decision
id: OQ-006
status: closed
review: draft
created: 2026-12-17
owner:
decided: 2026-12-17
generated: true
tags: [work, aceme, decision]
---

# OQ-006 Aceme Counselling Booking Data

**In short:** What does a booking need and show: which counsellor, which slots, can it be changed?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Counselling screens |

## Context

Schedule Call offers a seven-day strip, Morning, Afternoon or Evening, and a free-text query. It does not show a counsellor, exact times or existing bookings. The admin has a Scheduled Calls page.

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Student picks a day and a period; the admin assigns a counsellor and time | Matches today | The student cannot see when the call is |
| B. Student picks a counsellor and an exact slot from availability | Clear and final | Needs counsellor availability data |

## Recommendation

Ask the developer what Scheduled Calls stores. [Proposal] A with a status the student can see: Requested, Confirmed, Done, plus reschedule and cancel.

## Decision

A. Student picks a day and a period; the admin assigns a counsellor and time. Closed 2026-12-17.

Delegated to the agent. The admin "Scheduled Calls" page exists but was empty, so what a booking stores was not seen. The design shows a status the student can follow (Requested, Confirmed, Done) with reschedule and cancel. [Proposal] until the developer confirms the data.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
