# Context summary: Figma + AI workflow and AI Bridge v2

## Goal
Work with one guidelines document and many Figma design files using AI. Some older designs exist only in Figma, and rebuilding them in code did not match the original designs. The user wants a permanent solution that does not depend on Figma's MCP usage limits.

## Constraint
The user is on the **Figma free (Starter) plan**.

## Decisions and reasoning

1. **Figma MCP vs web app.**
   - First recommendation: use both. The Figma MCP is best for keeping Figma as the source of truth. Code is best for working UI.
   - On the free plan the official Figma MCP has a very small monthly tool-call cap (from memory, about 6 per month; verify on Figma's pricing page). So it is not practical for bulk work.

2. **Own plugin as the workaround.**
   - The Figma Plugin API is separate from the MCP and has no call quota. A development plugin can be run in any file from the desktop app on the free plan.
   - A plugin can read full layout data (auto-layout, padding, fonts, effects, components, variables) and write to the canvas. It can also talk to a local server over WebSocket.
   - Design: the AI connects over MCP or REST to a local server, which talks over WebSocket to the plugin in Figma.

3. **Review of the user's existing plugin** (`figma-ai-bridge`, built about 10 months earlier). Static review only, not run:
   - The transport design was sound.
   - It used synchronous `getNodeById` and style getters, which break under `documentAccess: "dynamic-page"`.
   - Its reads were too shallow: no layout, no text properties, children listed as id/name/type only. That is not enough for faithful reproduction.
   - It set invalid padding properties in `set_auto_layout`.
   - It listened on all network interfaces, had an open CORS policy and weak random API keys.
   - Running the server by hand and as an MCP server at the same time causes a port clash.
   - It put base64 images straight into MCP replies, which floods the context.
   - It contained many hard-coded one-off builders.

4. **Direction from the user.**
   - Use the plugin plus Claude to create designs in Figma itself, not only export.
   - The plan was approved after an initial misstep: I had started creating files inside the repo before being told not to make changes. That work was moved out, the repo was left clean, and work resumed only after the user confirmed.
   - The tool must be universal and not tied to this repo, so it was placed in `D:\New folder\figma-ai-bridge`.
   - `execute_code` (raw JS in the plugin) is included but off by default, enabled with `AIB_ALLOW_CODE=1`.

## What was built (`D:\New folder\figma-ai-bridge`)

| File | Purpose |
|---|---|
| `plugin/code.js` | Plugin core (async API throughout) |
| `plugin/ui.html` | Panel UI, no external fonts |
| `plugin/manifest.json` | Original manifest, unchanged |
| `server/index.js` | WebSocket + REST + MCP server |
| `test/run.js` | Offline test suite |
| `README.md` | Setup and usage |
| `package.json` | Dependencies: MCP SDK, express, ws, zod |
| `.gitignore` | Ignores node_modules, exports and the key file |

**Plugin capabilities**
- **Read:** `dump_tree`, `get_selection`, `get_node_info`, `find_nodes`, `get_design_system`, `get_styles`, `get_variables`, `get_local_components`, `get_fonts`, `scan_text_nodes`, `list_pages`.
- **Build and edit:** `build_from_spec` (a whole screen from one JSON spec), `update_node(s)`, `svg_to_node`, `clone_node`, `reparent`, `group_nodes`, `ungroup_node`, `delete_nodes`, `make_component`, `make_variants`.
- **Design system:** `create_styles`, `create_variables`.
- **Prototype:** `set_prototype`.
- **Verify:** `export_frames` (images saved to disk), `audit_node` (hard-coded colors, unstyled text, off-grid spacing, fractional sizes, default names, small targets).
- **Other:** `set_page`, `create_page`, `set_focus`, `execute_batch`, `execute_code` (opt-in).

**Behavior**
- Commands run one at a time, each as its own undo step.
- Frames and shapes are transparent unless a fill is given.
- `w`/`h` accept a number, "hug", "fill" or "fixed".
- Missing fonts fall back to Inter with a warning.
- Top-level nodes are placed beside existing content.

**Server hardening**
- Binds to `127.0.0.1` only.
- Rejects WebSocket connections from browser origins.
- Random API keys.
- Auto-joins the channel when one Figma file is connected.
- Images and results larger than `AIB_INLINE_MAX` (default 30000 characters) are saved to `./figma-exports/`, and a file path is returned instead.

## Verification status
- **Done:** 25 of 25 offline tests pass, covering the plugin logic against a fake Figma API and the server against a mock plugin (REST, MCP initialize and tool listing, auto-join, image saving, size-based saving, key checks, origin rejection, `execute_code` gating).
- **Not done:** nothing has been run in real Figma or in a real Claude Code session.
- **Likely areas to need a small fix on first real use:** component variants, gradient angle and a few API behaviors. `execute_code` may be blocked by Figma's sandbox.

## How to use
1. Install Node.js 18+ and run `npm install` in the folder if needed.
2. In the Figma desktop app: *Plugins > Development > Import plugin from manifest...* and pick `plugin/manifest.json`.
3. Register the server with Claude Code (do not also start it by hand):
   ```bash
   claude mcp add figma-bridge -- node "D:/New folder/figma-ai-bridge/server/index.js"
   ```
   To enable `execute_code`, add `-e AIB_ALLOW_CODE=1` before the `--`.
4. Open a **duplicate** of an old design file, run *Plugins > Development > AI Bridge*, and keep the panel open.
5. First prompt to try: "Run `get_design_system`, then `dump_tree` on this frame."

## Other notes
- The user's original download folder was not modified.
- The IQSandbox repo was left clean (`git status` shows no changes).
- An earlier `npm` call in the shell failed with an out-of-memory error. The dependencies were copied from the original project instead, and the tests ran fine.

## Open items
- Try it on a real file and report what breaks.
- Decide whether to keep `execute_code` enabled once it is proven useful.
- Optional next steps: a guidelines-compliance checklist built from the user's guidelines document, and `GUIDELINES.md` as the standing context for Claude.
