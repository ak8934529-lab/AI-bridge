---
name: design-system-discovery
description: Inspect the active Figma file and its relevant library before design work. Finds reusable components, variants, variables, styles, fonts, and nearby examples without making edits.
---

# Design-system discovery

Read-only workflow:

1. Confirm the connected file with `get_document_info`. If several channels are connected, use
   `join_channel` only after the human selects the target.
2. Call `get_design_system` for an overview.
3. Use `get_local_components`, `get_variables`, `get_styles`, and `get_fonts` to inspect relevant
   entries. Search with `find_nodes`; inspect candidate examples using `dump_tree` or
   `get_node_info`.
4. Record exact component, variant, variable, style, and node names/IDs. Do not assume naming or
   import equivalence from memory.
5. Return recommended reuse and missing primitives. Do not create a new component, style, or variable
   during discovery.
