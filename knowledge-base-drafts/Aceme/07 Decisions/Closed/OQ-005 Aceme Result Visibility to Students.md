---
title: "OQ-005 Aceme Result Visibility to Students"
type: work
doc_type: decision
id: OQ-005
status: closed
review: draft
created: 2026-12-17
owner:
decided: 2026-12-17
generated: true
tags: [work, aceme, decision]
---

# OQ-005 Aceme Result Visibility to Students

**In short:** What does a student see once a result is declared?

| | |
|---|---|
| Asked by | The agent, from the student-side walkthrough, 2026-12-17 |
| Waits on | The designer, then the developer or product owner |
| Blocks | Result detail, Results list |

## Context

My Results shows only "Evaluation in progress". The wizard's last step has "Visibility, approval" settings, so what a student sees may depend on the activity. The admin Results screens show total marks, awarded marks and section marks, so those exist.

Source: Aceme dev student site walkthrough, 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Score, qualified or not, section marks, time taken | Useful, matches admin data | Reveals more than some schools want |
| B. Status only (qualified or not) | Safe default | Little for the student to act on |

## Recommendation

[Proposal] Design A with the parts that can be switched off by the activity's visibility setting; confirm what that setting controls.

## Decision

A. Show the result once Declared. Closed 2026-12-17.

Delegated to the agent on 2026-12-17 after checking the admin app. Results move Pending evaluation, Evaluated, Declared (admin Results & Insights shows these three counts). A student sees "Waiting for evaluation" until Declared, then the result. An email template "Your Assessment Result Has Been Declared" exists. The admin table holds per-section marks (for example Maths, Physics, Chemistry, English), so section marks are shown. What the Declare step reveals (score, status, rank) is [Unverified]: no declared result exists on the dev site.

## Connects to

[[Aceme]] · [[Aceme Student App Redesign Plan]]
