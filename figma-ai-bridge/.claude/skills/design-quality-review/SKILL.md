---
name: design-quality-review
description: Independently review changed Figma frames against approved criteria, local design-system usage, layout, responsive/state coverage, and exported visuals. Read-only.
---

# Design quality review

1. Read the approved plan and acceptance criteria. Confirm the connected file and inspect the changed
   node tree; never assume what changed from the builder's summary alone.
2. Compare the result with nearby file patterns and the relevant team/project guides.
3. Check that expected local components, variants, variables, and styles are used where available.
4. Run `audit_node` on each changed frame. Explain each remaining finding; do not hide a warning by
   changing the audit scope.
5. Export affected frames with `export_frames` and inspect the actual images. Compare the visual result
   against the task's criteria and the original code screen when applicable.
6. Review only the states and viewports named in the plan. List any unverified states plainly.
7. Return pass/fail per criterion, evidence, node IDs reviewed, export paths, audit results, and issues.
   Do not edit the file or mark human acceptance on the user's behalf.
