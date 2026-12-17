---
name: repo-screen-to-figma
description: Bring an implemented repository screen into an existing Figma file using its local components, variables, styles, assets, and page conventions. Requires a confirmed screen, target file, and human-approved mapping plan before Figma edits.
---

# Repository screen to Figma

1. Identify the repository, route/page/component, intended fidelity, and target Figma file. The team
   member must open AI Bridge in the file for this task. Ask for
   one missing item if it cannot be inferred reliably.
2. Read the screen implementation and trace its component tree, styles/tokens, assets, text, state,
   and responsive behavior. Use a running preview only if available; don't invent behavior from a
   component name.
3. Run `figma-context-discovery` against the target. Find local components, variants, variables,
   styles, and similar screens that map to the code.
4. Run `responsive-state-mapping` when the task includes responsive sizes or meaningful UI states.
5. Prepare a mapping table: code component/style/asset → Figma component/token/style/asset, plus
   explicit gaps and inferred design decisions. Present the target page/frame and proposed structure.
6. Wait for human approval before writes. If the target library lacks an equivalent, explain the
   proposed new primitive instead of silently substituting an unrelated component.
7. Build using `build_from_spec` and instances or existing assets where possible. Keep hierarchy
   aligned with auto-layout and use local styles/variables; avoid detached generic copies.
8. Re-read, audit, export, inspect, and report node IDs and visual differences against the source.
   Ask the human to accept before any Plane update.
