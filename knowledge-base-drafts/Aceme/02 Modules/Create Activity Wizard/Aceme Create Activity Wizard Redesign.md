---
title: Aceme Create Activity Wizard Redesign
type: work
doc_type: reference
status: active
review: draft
created: 2026-12-17
verified: 2026-10-19
sources: ["HTML mockup: Create Activity 8-step wizard (Main.dc.html, a React mock with a runtime preview panel), 2026-10-17", "Figma file Quizzy, page Aceme Designs"]
generated: true
tags: [work, product, module]
---

# Aceme Create Activity Wizard Redesign

**In short:** An activity (a test or assignment) is created in an 8-step wizard. The mockup was built in Figma twice: a faithful copy of the HTML, and a revamp with better UI and UX but the same parameters and options. Five further layouts of the step form were sketched. Designed, not built.

**Source:** the HTML mockup and the Figma file. **Read on:** 2026-10-19 (steps re-read from the HTML on 2026-12-17).

## The eight steps

| # | Step | Helper line in the mockup | Options seen |
|---|---|---|---|
| 1 | Activity nature | Category, attempts, type | Category (B Tech Entrance Test, MSC (non-sec), Common Entrance Test); type Regular, Mock, Assignment; attempts Limit or No limit, "each new attempt opens after the previous one"; Regular or Backlog |
| 2 | Test and evaluation | Test, evaluators, cut-off | Test, evaluators, cut-off |
| 3 | Time and schedule | Window, lobby, timers | Open, Fixed window, Duration from assignment, Window plus student duration |
| 4 | Audience | Clubs, batches, lists | Clubs and batches, Contact list, Conditions, Open for all; Assign directly or Recommend to students |
| 5 | Security | Proctoring, devices, IP | Proctored or Non-proctored; devices; IP restriction |
| 6 | Session and submit | Relogin, resume, exit | Resume limits ("each resume allowed within"); on exit: end test and return to dashboard, log out to login page, log out and redirect |
| 7 | Advanced proctoring | Flags, screenshots | Flags, screenshots |
| 8 | Results and publish | Visibility, approval | Visibility, approval |

The mockup has a runtime preview panel that shows defaults as if chosen.

## Figma versions (page Aceme Designs)

- **Faithful:** section "Create Activity – 8-step wizard" (x=34000): 8 steps plus 2 alternates (Step 1 Mock, Step 2 mixed test). Untouched since built.
- **Revamp:** section "…(revamp)" (x=38000), 10 frames. Horizontal stepper, two- and three-column groups, toggles as panels with their own settings, option cards in one row, a sticky action bar (Back, Cancel, Save draft, Save and continue), a compact summary panel. The step title was removed because the stepper already names the step; a one-line helper stays.
- **Menu closed:** a twin of each, with the collapsed sidebar.
- **Five step-form samples** (section "Step form – 5 samples"), all Step 3: vertical rail with progress, top tabs plus a summary strip, a focused single card with a progress bar, an accordion checklist, a side drawer over a dimmed Campaigns page.
- **Components** (19, section "Create Activity – Components"): form components in the Quizzy drawer style (outlined `#b6aeff` fields, radius 8), the Switch and box components, a Step tab, a Step section header, a Radio card.

## Known limits of the revamp

The preview still shows defaults as if chosen; the sidebar sub-item is not highlighted (a component limit).

## Connects to

[[Aceme]] · [[Aceme Design Decisions]] · [[Aceme Figma File]]
