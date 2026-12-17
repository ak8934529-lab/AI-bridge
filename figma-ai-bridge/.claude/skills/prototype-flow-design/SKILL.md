---
name: prototype-flow-design
description: Plan and wire an approved clickable Figma prototype using the bridge. Use when task acceptance criteria include navigation, interactions, or a prototype flow.
---

# Prototype flow design

1. Read task criteria and inspect all candidate source/destination frames.
2. Return an interaction table: source node/frame, trigger, destination, transition, and user outcome.
3. Mark missing destinations and ambiguous behavior. Do not invent a product flow to make the prototype
   appear complete.
4. Wait for human approval of the interaction table before writes.
5. Apply approved links with `set_prototype` only. Re-read the links and inspect each path from its
   entry frame.
6. Report loops, dead ends, unreachable frames, and unfinished interactions.
