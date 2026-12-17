---
name: responsive-state-mapping
description: Map a screen's breakpoints and meaningful UI states from task requirements or repository code to a Figma frame plan. Use for responsive screens, flows, and state-heavy interfaces.
---

# Responsive and state mapping

1. Identify required viewports/breakpoints from the task, repository, and project guide. Do not invent
   numerical breakpoints when the source does not define them.
2. Inventory meaningful states in scope: default, loading, empty, error, success, disabled, selected,
   hover/focus, and permission/role variations as applicable.
3. Trace the source component and stylesheet to determine which dimensions and states are explicit.
4. Compare with existing Figma pages and variants. Reuse established frame widths, naming, and
   variant properties.
5. Return a frame/state matrix with source and assumptions. Ask the human to approve any inferred
   states before building them.
