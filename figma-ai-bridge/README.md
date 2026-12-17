# AI Bridge v2

Lets an AI agent (Claude Code, Claude Desktop, Cursor, or anything that speaks HTTP) read and build designs in **Figma**, using a plugin you run yourself. It works on the **free Figma plan**: the plugin API has no call quota.

```
Claude Code / Desktop / Cursor --MCP (stdio)--+
Scripts, other agents --------REST------------+--> server/index.js --WebSocket--> Figma plugin --> canvas
```

Everything runs on your machine and listens on `127.0.0.1` only.

## Setup (once)

1. Install Node.js 18+.
2. In this folder: `npm install` (skip if `node_modules` is already here).
3. Figma **desktop app**: *Plugins > Development > Import plugin from manifest...* and pick `plugin/manifest.json`.

## Use with Claude Code

Register the server as an MCP server. Do **not** also start it by hand (both would want port 3055).

```bash
claude mcp add figma-bridge -- node "D:/New folder/figma-ai-bridge/server/index.js"
```

To also enable the `execute_code` escape hatch (runs raw JS inside the plugin; off by default):

```bash
claude mcp add figma-bridge -e AIB_ALLOW_CODE=1 -- node "D:/New folder/figma-ai-bridge/server/index.js"
```

Then, every session:

1. Open your Figma file and run *Plugins > Development > AI Bridge*. Keep the panel open. It reconnects on its own.
2. Ask Claude to work. With one file connected, tools auto-join. With several, call `join_channel` with the Channel ID shown in the panel.

Other clients: point them at `node server/index.js` as a stdio MCP server, or use REST (below).

## Design task orchestration (Claude Code)

This project includes a Claude Code workflow for turning reviewed product tasks into scoped Figma
changes. Start with [AGENTS.md](AGENTS.md), then use the project agents in `.claude/agents/` and
skills in `.claude/skills/`. The workflow and handoffs are in
[`orchestration/DESIGN_WORKFLOW.md`](orchestration/DESIGN_WORKFLOW.md).
Guideline ownership, task context, source trust, and how each member connects the Figma file for a task
are documented in [`orchestration/GUIDELINES_AND_CONTEXT.md`](orchestration/GUIDELINES_AND_CONTEXT.md).
Agent selection and safe handoffs are described in
[`orchestration/AGENT_ROUTING.md`](orchestration/AGENT_ROUTING.md); reusable task packet, change plan,
and handoff templates are in [`orchestration/templates/`](orchestration/templates/).
Starter templates for team and project guidance live in [`guidelines/`](guidelines/README.md); they do
not contain invented company policy.

The workflow supports:

- Plane tasks with relevant comments and connected chat context → existing Figma design.
- An implemented repository screen → a new or existing Figma page using that file's components,
  variables, styles, and layout conventions.

Use `/figma-task-to-design` for the end-to-end workflow. The supporting skills cover task intake,
guideline resolution, file and design-system discovery, repository mapping, responsive states,
component curation, prototype wiring, review, and handoff. The agents divide task analysis, Figma and
repository research, screen implementation, shared-library curation, prototype work, and independent
review.

Each member opens the AI Bridge plugin in the Figma file needed for the task; the connected file is
the live design context. Configure Plane and external chat MCP connections in the agent host separately.
The workflow first summarizes tasks for human confirmation, then requires
approval of a node-level plan before modifying Figma. Plane comments or state changes require their
own approval after visual review. Other MCP clients can use the workflow document as guidance, but
the `.claude/` agent and skill files are native to Claude Code.

## What the AI can do

| Group | Tools |
|---|---|
| Understand the file | `get_design_system`, `get_styles`, `get_variables`, `get_local_components`, `get_fonts`, `find_nodes`, `list_pages` |
| Read a design faithfully | `dump_tree`, `get_selection`, `get_node_info`, `scan_text_nodes` |
| Build and edit | `build_from_spec`, `update_node(s)`, `svg_to_node`, `clone_node`, `reparent`, `group_nodes`, `delete_nodes`, `make_component`, `make_variants` |
| Design system | `create_styles`, `create_variables` |
| Prototype | `set_prototype` |
| Verify | `export_frames` (images saved to disk), `audit_node` (hard-coded colors, unstyled text, off-grid spacing, tiny targets, default names) |
| Other | `set_page`, `create_page`, `set_focus`, `execute_batch`, `execute_code` (opt-in) |

`build_from_spec` creates a whole screen in one call:

```json
{ "type": "frame", "name": "Card", "w": 320, "h": "hug", "fill": "#FFFFFF", "radius": 12,
  "stroke": "#E5E7EB", "effects": [{ "type": "shadow", "y": 2, "blur": 8, "color": "#00000020" }],
  "layout": { "dir": "col", "gap": 8, "padding": [16, 20] },
  "children": [
    { "type": "text", "name": "Title", "text": { "chars": "Hello", "size": 18, "weight": 600 }, "color": "#111827", "w": "fill" },
    { "type": "instance", "component": "Button", "props": { "State": "Hover" }, "overrides": { "Label": "Save" } }
  ] }
```

Notes: `w`/`h` take a number, `"hug"`, `"fill"` or `"fixed"`. Frames and shapes are transparent unless `fill` is set. Colors are hex. Fonts that are missing fall back to Inter with a warning. Every command is a separate undo step in Figma (Cmd/Ctrl+Z).

## Large results and images

Images from `export_frames`, and any result over `AIB_INLINE_MAX` characters (default 30000), are written to `./figma-exports/` (relative to where the server was launched) and the tool returns the file path. Claude reads the file instead of getting it in its context.

## REST

`/status` shows channels. Other calls need the `x-api-key` shown in the plugin panel.

```bash
curl -X POST http://127.0.0.1:3055/api/command \
  -H "Content-Type: application/json" -H "x-api-key: AIB-XXXX" \
  -d '{"type":"get_document_info"}'
```

`/api/batch` takes `{"commands":[{"type":"...","params":{}}]}`. `/api/commands` lists tool names.

## Settings

| Env var | Default | Meaning |
|---|---|---|
| `PORT` | 3055 | Server port |
| `AIB_EXPORT_DIR` | `./figma-exports` | Where images and large results go |
| `AIB_INLINE_MAX` | 30000 | Characters returned inline before saving to a file |
| `AIB_ALLOW_CODE` | off | `1` enables `execute_code` |
| `CMD_TIMEOUT_MS` | 300000 | Per-command timeout |

If you change `PORT`, change the Server URL in the plugin panel too.

## Tests

`npm test` runs offline checks (no Figma needed): the plugin logic against a fake Figma API, and the server against a mock plugin. They cannot prove behaviour inside real Figma, so try a small build first.

## Troubleshooting

- **"No Figma plugin is connected"**: run the plugin in the Figma *desktop* app and keep its panel open.
- **"Port 3055 is already in use"**: another copy is running (often one you started by hand). Stop it, or set `PORT`.
- **Claude can't see the tools**: restart the Claude session after `claude mcp add`.
- **Wrong or missing font**: ask Claude to call `get_fonts` first.
- **Work on a copy of important files** until you trust the results.
