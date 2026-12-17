---
title: "OQ-009 Aceme Student Notifications"
type: work
doc_type: decision
id: OQ-009
status: closed
review: draft
created: 2026-12-17
owner:
decided: 2026-12-17
generated: true
tags: [work, aceme, decision]
---

# OQ-009 Aceme Student Notifications

**In short:** Which events notify a student, and by what channel?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Header bell and Home |

## Context

The admin has a Template Manager, so email and message templates exist. The student site shows no bell, no list of messages and no reminders.

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. In-app bell plus the existing email templates | Little new work | Reminders need scheduling |
| B. Email and SMS only; nothing in the app | No new UI | Students miss things while signed in |

## Recommendation

[Proposal] A for: test assigned, deadline near, result declared, call confirmed.

## Decision

A. In-app bell plus the existing email templates. Closed 2026-12-17.

Delegated to the agent. The admin Template Manager has four active email templates: Login OTP, Login verification, "A new activity has been assigned to you", and "Your Assessment Result Has Been Declared". No template exists for a booked call or a deadline reminder, so those two are [Proposal]. The bell lists the same events.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
