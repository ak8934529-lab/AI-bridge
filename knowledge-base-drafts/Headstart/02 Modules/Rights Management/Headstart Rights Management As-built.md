---
title: Headstart Rights Management As-built
type: work
doc_type: as-built
status: active
review: draft
created: 2026-12-17
verified: 2026-10-27
generated: true
tags: [work, product, module]
---

# Headstart Rights Management As-built

**In short:** What the live Rights Management page showed on 2026-10-27, read without toggling or saving anything. It is stale by the `verified` date: recheck the stage page before relying on a count. The redesign is in [[Headstart Rights Management Redesign]].

| | |
|---|---|
| Code | none in iqsandbox |
| Version | the stage site on 2026-10-27 |
| Demo path | stage site, signed in as a super admin, menu "Rights Management" (`/rights-management`) |

## Built (as seen)

| Part | State | Note |
|---|---|---|
| Role selector | Built | A "Select Role" dropdown, 260 x 37, 17 roles ([[Headstart Roles and Users]]) |
| Enabled count | Built | "11 of 71 menus enabled" for the selected role |
| Module accordions | Built | 23 modules in a 2-column masonry grid; one open at a time; counters such as "1 / 12" |
| Permissions | Built, menu-level only | One on/off switch per menu (71). No view, create, edit, delete or export actions |
| Save, Cancel, Reset | Not seen | No such control anywhere on the page. Autosave or missing: [Unverified]. See [[OQ-005 Headstart Rights Save Model]] |
| Role create, edit, clone, delete, user counts | Not on the page | |

## Modules and menu counts

Dashboard 12, Data Segment Manager 1, Resources 1, Communication 1, Client Manager 3, Lead Manager 6, Application Manager 2, Campaign Manager 2, User Access Control 8, Form Desk 4, Marketing 1, Query Manager 1, Report And Analytics 1, Automation 4, Template Manager 5, Offline Data 4, Campaign Performance 1, Interview Manager 4, Voucher Manager 1, Setting 2, Others 4, Features 1, Call Manager 2. Total 71.

## Known gaps (our audit, 2026-10-27)

- No unsaved state or confirmation; state hidden inside collapsed accordions.
- Actions such as Create Lead and Create User are listed as menus.
- The left navigation has Accounts Manager, WAT Details, Admission Manager and Conversation Manager, which are not in the rights list.
- Naming: "Brench Marking Dashboard", "Qcd Call List", "Qa Manager" under Dashboard, "Report And Analytics" against "Reports & Analytics", "Interview Module" against "Interview Manager", "Resources" under two modules, "Setting > Setting".
- Six single-item modules are named like their one item.
- The chatbot button overlaps the right column counters; grey-on-grey off switches.

## Change log

- 2026-12-17: created from the 2026-10-27 audit notes.
