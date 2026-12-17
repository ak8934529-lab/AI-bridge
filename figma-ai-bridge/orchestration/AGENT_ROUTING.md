# Agent routing and handoffs

Use agents as bounded workers with explicit inputs and outputs. The workflow agent owns the task
conversation and approval gates; specialist agents return evidence or perform an approved,
well-scoped operation. Do not ask every agent to inspect every task.

## Route by work type

| Request | Lead | Delegate when useful | Skills to load | Required output |
|---|---|---|---|---|
| Task from issue, comments, or chat | `figma-workflow` | `design-task-analyst` | `figma-task-to-design`, `task-intake`, `guideline-resolution` | Confirmed task packet and unresolved conflicts |
| Update a screen already in Figma | `figma-workflow` | `figma-context-researcher` | `figma-context-discovery`, `design-system-discovery`, `figma-design-update`, `design-quality-review`, `figma-handoff` | Context findings, approved change plan, implementation, independent review |
| Bring an implemented repo screen into Figma | `figma-workflow` | `repo-screen-mapper`, `figma-context-researcher` | `repo-screen-to-figma`, `responsive-state-mapping`, `design-system-discovery`, `design-quality-review`, `figma-handoff` | Code-to-Figma mapping, states, approved change plan, implementation, review |
| Shared library change | `figma-workflow` | `figma-context-researcher`, `design-system-curator` | `design-system-discovery`, `figma-component-curation`, `design-quality-review`, `figma-handoff` | Consumer impact plan, separate approval, library change, representative-instance review |
| Clickable prototype | `figma-workflow` | `prototype-specialist` | `prototype-flow-design`, `design-quality-review`, `figma-handoff` | Approved interaction map and verified links |
| Review existing work | `figma-workflow` | `figma-reviewer` | `design-quality-review`, `figma-handoff` | Criteria-by-criteria evidence and findings |

Skills are selected by procedure, not delegated as agents. Load the narrowest skill set needed for the
current stage. The orchestrator may do read-only discovery itself when a specialist adds no value.

## Handoff sequence

```text
request sources -> analyst -> human confirms task packet -> Figma/code discovery
-> orchestrator presents change plan -> human approves plan -> builder/curator/prototype specialist
-> independent reviewer -> human accepts result -> handoff
```

The analyst and discovery roles may work in parallel only when they have independent sources and
read-only access. Planning waits until their evidence is returned. Any Figma write is sequential:
one worker, one approved plan, one active target at a time. The reviewer starts after the builder
returns changed node IDs and evidence; the builder does not self-review as the independent reviewer.

## Handoff contract

Every delegation includes:

1. Task packet and relevant source references.
2. Applicable team/project guides and skills to load.
3. Exact role, permitted scope, and whether the work is read-only or approved to write.
4. Expected output and stop conditions.

The returned result records observed facts separately from inference, names IDs and sources, and
lists missing context. A write worker receives the approved plan itself, including the active Figma
file/channel, page and node IDs, allowed operations, and acceptance criteria. A generic statement
such as “go ahead and make it good” is not an approved plan.

## Stop and return to the human

Stop delegation and surface the issue if the request is ambiguous, sources conflict, a guideline is
missing or stale, the connected file changes, a target ID no longer matches, the proposed edit exceeds
the approved scope, or an operation could affect a shared library or unrelated frames. Resume only
after the missing decision or updated approval is recorded.

## Host boundary

This routing file is host-independent guidance. `.claude/agents/` supplies Claude Code role files;
other hosts need adapters that preserve the same inputs, tool boundaries, handoffs, and approvals.
Agent prompts and subagent restrictions do not create a security boundary for the primary agent.
Bridge-side approval enforcement is still required for a technical guarantee.
