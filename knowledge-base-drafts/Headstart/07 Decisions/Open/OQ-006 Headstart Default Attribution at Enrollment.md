---
title: "OQ-006 Headstart Default Attribution at Enrollment"
type: work
doc_type: decision
id: OQ-006
status: active
review: draft
created: 2026-12-17
owner:
decided:
generated: true
tags: [work, headstart, decision]
---

# OQ-006 Headstart Default Attribution at Enrollment

**In short:** At enrollment, who gets the default 100% attribution: the lead owner or the user who uploads the fee receipt?

| | |
|---|---|
| Asked by | The agent, from the requirements doc analysis, 2026-12-17 (doc section 5.1 and 5.3) |
| Waits on | The developer who wrote the doc, then the product owner |
| Blocks | The default-rule banner and defaults on the attribution drawer |

## Context

Section 5.1 says that for a seat booking amount or enrollment fee the user who uploads the fee receipt gets 100%. Section 5.3 says a lead with one owner gets 100% to that owner at lead, application and enrollment level. Both are written as the default. 5.1 also mentions "secondary or tertiary" attribution, and tertiary is never defined.

Source: Requirements doc "Attribution, Incentive and Voucher Management" (Dec 5, 2026, written by the developer), read 2026-12-17.

## Options

| Option | For | Against |
|---|---|---|
| A. Receipt uploader at enrollment; owner at lead and application | Follows 5.1; rewards whoever closes the fee | Contradicts 5.3; the owner may get nothing at enrollment |
| B. Owner at all three levels; uploader only suggested | Follows 5.3; simple | Ignores 5.1 |

## Recommendation

Ask the developer which section is current. [Proposal] A, because 5.1 is the more specific rule. Define "tertiary" or drop the word.

## Decision

Open.

## Connects to

[[Headstart]] · [[Headstart Attribution Incentive and Voucher Module]] · [[Headstart Attribution Module Questions]]
