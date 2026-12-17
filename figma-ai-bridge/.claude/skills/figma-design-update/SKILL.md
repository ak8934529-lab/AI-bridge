---
name: figma-design-update
description: Apply an approved product change to an existing Figma screen while preserving its design system and surrounding file conventions. Requires an approved node-level plan.
---

# Update an existing Figma design

Use `figma-context-discovery` first. Do not proceed with writes until a human approves the specific
target and node-level change plan.

For missing breakpoints or states, run `responsive-state-mapping` and get approval for the frame/state
matrix before building. For shared component, variant, style, or variable changes, stop and use
`figma-component-curation` with a separate approved library scope.

1. Re-read the page and target subtree. Confirm the IDs and reusable component/token references have
   not changed since approval.
2. Match the approved intent to existing components and variants. Use instances where possible;
   use local variables and styles for colors, spacing, effects, and typography where available.
3. Keep the edit inside the approved page and frame. Prefer a new clearly named frame or section for
   a new state or variant. Do not delete old work unless the plan names it.
4. Minimize Bridge round trips: use `update_nodes` for related changes, pass multiple frames in one
   `build_from_spec` call where practical, and use `execute_batch` for compatible independent commands.
   Keep dependent writes in order and batches limited to one approved change. Avoid `execute_code` when
   a named tool covers the operation.
5. Re-read the changed subtree. Report node IDs and any warnings to the reviewer.
6. Run `audit_node`, export affected frames, inspect the images, and compare with approved criteria.
   Return evidence and unresolved issues for human acceptance.
