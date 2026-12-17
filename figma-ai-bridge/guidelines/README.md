# Shared design guidance

This directory is the starter location for durable AI Bridge guidance. It is intentionally separate
from task-specific prompts, chat excerpts, and exported Figma trees.

## Suggested contents

- `team-guidelines.md` — organization-wide brand, design-system, writing, and accessibility rules.
- `projects/<project>/context.md` — product vocabulary, primary users, core flows, relevant
  repositories, Figma files/libraries, known exceptions, and project owner.
- `projects/<project>/references/` — focused source documents that agents should consult only when
  relevant.

Use the templates in `templates/`. Do not fill them with inferred company policy. The team owner must
provide and review the real guidance.

## Ownership and change control

Each shared guide should say who owns it, what scope it covers, where its facts came from, when it
became effective, and when it should be reviewed. A change to team-wide rules should be reviewed by
the design-system or brand owner. Project guides should be reviewed by the project design lead.

## Loading guidance for a task

The orchestrator should select relevant guides by the requested project and task, then give agents
only those references. If a required guide is absent, it should say that and ask the human for the
source or proceed with a clearly marked assumption only when the missing detail is non-blocking.

Live Figma components, variables, styles, and node trees are inspected through the member's active
AI Bridge connection. They are evidence about the file as it exists now; they do not replace written
brand policy or task acceptance criteria.
