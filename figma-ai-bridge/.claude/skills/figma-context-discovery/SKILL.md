---
name: figma-context-discovery
description: Read a Figma file before proposing a design change. Finds the target page and frames, local design system, nearby precedents, and reuse candidates using AI Bridge. Read-only.
---

# Figma context discovery

Use this before planning any edit. Do not call write-capable tools during discovery. Each team member
connects the Figma file by opening the AI Bridge plugin in it for the current task.

1. Confirm the active channel/file with `get_document_info`; if multiple files are connected, select
   the intended channel explicitly.
2. Use `list_pages` only if the requested page is not already known. Search with `find_nodes` using
   product vocabulary, then use `get_node_info` or `dump_tree` on the likely frame. Prefer a focused
   subtree over a full-file dump, and do not re-read unchanged nodes.
3. For a first pass on a file or a design-system change, call `get_design_system`. For a focused screen
   change, inspect only the relevant components, variables, styles, or fonts; these inventories can
   scan the whole file and add unnecessary delay when used by default. Record only the reuse evidence
   needed for the task.
4. Compare sibling screens and nearby patterns. Preserve the page's naming, layout, spacing, and
   component conventions.
5. Return the exact page/frame/node targets, candidate reuse, relevant existing states, and any gaps.
   Separate observed facts from assumptions. If no good target or component exists, say so rather
   than creating a replacement during discovery.
