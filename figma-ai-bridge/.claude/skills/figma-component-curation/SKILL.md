---
name: figma-component-curation
description: Create or update shared Figma components, variants, variables, and styles when a task explicitly includes a library change. Requires approval of the shared-library impact plan.
---

# Figma component curation

Do not use this skill for an ordinary screen change. Shared-library work needs its own approved scope.

1. Run `design-system-discovery` and identify the exact library file/page and affected component or
   token IDs.
2. Search for duplicates and inspect existing instances/variants before proposing a change.
3. Present the reason, proposed API/variant properties, token bindings, likely consumers, migration
   implications, and verification plan. Wait for human approval.
4. Re-read the target. Use `make_component`, `make_variants`, `create_variables`, or `create_styles`
   only when appropriate to the approved plan.
5. Preserve existing instance behavior where possible; document breaking changes and affected
   consumers. Do not silently detach or replace consumer instances.
6. Run `audit_node`, inspect representative instances, export previews, and report changed IDs.
