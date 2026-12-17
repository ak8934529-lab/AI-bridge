#!/usr/bin/env node
// AI Bridge v2 - unified server (server/index.js)
//
//   1. WebSocket  ws://127.0.0.1:3055   the Figma plugin connects here
//   2. REST       http://127.0.0.1:3055 scripts / other agents (x-api-key header)
//   3. MCP stdio                         Claude Code, Claude Desktop, Cursor
//
// Start it ONCE, either by hand (REST only) or - preferably - by registering it
// as an MCP server so the client launches it. Never both: they share port 3055.
//
// Env:
//   PORT              default 3055
//   AIB_EXPORT_DIR    where images / large results are saved (default ./figma-exports)
//   AIB_INLINE_MAX    max characters returned inline before saving to a file (default 30000)
//   AIB_ALLOW_CODE=1  enable the execute_code tool (runs JS inside the plugin)

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const { WebSocketServer } = require('ws');
const { McpServer } = require('@modelcontextprotocol/sdk/server/mcp.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const { z } = require('zod');

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const PORT = Number(process.env.PORT) || 3055;
const HOST = '127.0.0.1';
const COMMAND_TIMEOUT = Number(process.env.CMD_TIMEOUT_MS) || 300_000;
const INLINE_MAX = Number(process.env.AIB_INLINE_MAX) || 30_000;
const EXPORT_DIR = path.resolve(process.env.AIB_EXPORT_DIR || path.join(process.cwd(), 'figma-exports'));
const ALLOW_CODE = process.env.AIB_ALLOW_CODE === '1';
const CHANNELS_FILE = path.join(__dirname, 'channels.json');

function log(tag, msg) {
  // stderr only: stdout belongs to the MCP stdio transport
  console.error(`[${new Date().toTimeString().slice(0, 8)}] [${tag}] ${msg}`);
}

// ---------------------------------------------------------------------------
// Channels (channelId -> { plugin: ws|null, apiKey })
// ---------------------------------------------------------------------------
const channels = new Map();

function loadChannels() {
  try {
    if (!fs.existsSync(CHANNELS_FILE)) return;
    const parsed = JSON.parse(fs.readFileSync(CHANNELS_FILE, 'utf8'));
    for (const [id, v] of Object.entries(parsed || {})) {
      if (v && typeof v.apiKey === 'string') channels.set(id, { plugin: null, apiKey: v.apiKey });
    }
    log('STORE', `Loaded ${channels.size} channel key(s)`);
  } catch (e) {
    log('STORE_ERR', e.message);
  }
}

function saveChannels() {
  try {
    const out = {};
    for (const [id, ch] of channels) out[id] = { apiKey: ch.apiKey };
    fs.writeFileSync(CHANNELS_FILE, JSON.stringify(out, null, 2), 'utf8');
  } catch (e) {
    log('STORE_ERR', e.message);
  }
}

const genApiKey = () => 'AIB-' + crypto.randomBytes(9).toString('base64url').toUpperCase().replace(/[-_]/g, 'X');
const wsReady = (ws) => ws && ws.readyState === 1;
const wsSend = (ws, obj) => { if (wsReady(ws)) ws.send(JSON.stringify(obj)); };
const connected = () => [...channels.entries()].filter(([, ch]) => wsReady(ch.plugin)).map(([id]) => id);

loadChannels();

// ---------------------------------------------------------------------------
// Command transport
// ---------------------------------------------------------------------------
const pending = new Map();

function sendToFigma(channelId, type, params = {}) {
  return new Promise((resolve, reject) => {
    const ch = channels.get(channelId);
    if (!ch) return reject(new Error(`Channel "${channelId}" not found`));
    if (!wsReady(ch.plugin)) return reject(new Error(`Figma plugin is not connected on channel "${channelId}". Open Plugins > Development > AI Bridge in Figma.`));
    const id = crypto.randomUUID();
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Command "${type}" timed out after ${COMMAND_TIMEOUT / 1000}s`));
    }, COMMAND_TIMEOUT);
    pending.set(id, { resolve, reject, timer });
    wsSend(ch.plugin, { t: 'm', c: channelId, m: { i: id, t: type, p: params } });
  });
}

function resolvePending(msg) {
  const id = msg.i;
  if (!id || !pending.has(id)) return;
  const { resolve, reject, timer } = pending.get(id);
  pending.delete(id);
  clearTimeout(timer);
  if (msg.e) reject(new Error(msg.e));
  else resolve(msg.r);
}

// ---------------------------------------------------------------------------
// Result post-processing: keep big payloads out of the model's context
// ---------------------------------------------------------------------------
const safeName = (s) => String(s || 'node').replace(/[^\w.-]+/g, '_').slice(0, 60);
let exportSeq = 0;

function writeExport(name, ext, data) {
  fs.mkdirSync(EXPORT_DIR, { recursive: true });
  const file = path.join(EXPORT_DIR, `${new Date().toISOString().replace(/[:.]/g, '-')}_${++exportSeq}_${safeName(name)}.${ext}`);
  fs.writeFileSync(file, data);
  return file;
}

function finalize(type, result) {
  if (result && Array.isArray(result.images)) {
    return {
      images: result.images.map((img) => {
        const ext = String(img.format || 'png').toLowerCase();
        const buf = Buffer.from(img.base64, 'base64');
        return { id: img.id, name: img.name, file: writeExport(img.name, ext, buf), bytes: buf.length };
      }),
      note: 'Images saved to disk. Read the files to view them.',
    };
  }
  const text = JSON.stringify(result === undefined ? null : result);
  if (text.length > INLINE_MAX) {
    const file = writeExport(type, 'json', JSON.stringify(result, null, 2));
    return {
      savedTo: file,
      chars: text.length,
      note: `Result is large (${text.length} chars), so it was saved to disk. Read the file, or query a smaller subtree.`,
      preview: text.slice(0, 1200),
    };
  }
  return result;
}

async function run(channelId, type, params) {
  if (type === 'execute_code' && !ALLOW_CODE) {
    throw new Error('execute_code is disabled. Restart the server with AIB_ALLOW_CODE=1 to enable it.');
  }
  return finalize(type, await sendToFigma(channelId, type, params || {}));
}

// ---------------------------------------------------------------------------
// REST
// ---------------------------------------------------------------------------
const app = express();
app.use(express.json({ limit: '25mb' }));

function requireKey(req, res, next) {
  const key = req.headers['x-api-key'];
  if (!key) return res.status(401).json({ error: 'Missing x-api-key header' });
  for (const [id, ch] of channels) {
    if (ch.apiKey === key) { req.channelId = id; return next(); }
  }
  return res.status(403).json({ error: 'Invalid API key' });
}

app.get('/status', (req, res) => {
  res.json({
    status: 'running',
    port: PORT,
    exportDir: EXPORT_DIR,
    executeCode: ALLOW_CODE,
    channels: [...channels.entries()].map(([id, ch]) => ({ id, pluginConnected: wsReady(ch.plugin) })),
    uptime: Math.floor(process.uptime()) + 's',
  });
});

app.post('/api/command', requireKey, async (req, res) => {
  const type = req.body.t || req.body.type;
  const params = req.body.p || req.body.params || {};
  if (!type) return res.status(400).json({ ok: false, error: '"type" is required' });
  try {
    res.json({ ok: true, result: await run(req.channelId, type, params) });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post('/api/batch', requireKey, async (req, res) => {
  const commands = req.body.commands;
  if (!Array.isArray(commands)) return res.status(400).json({ ok: false, error: '"commands" must be an array' });
  try {
    res.json({ ok: true, result: await run(req.channelId, 'execute_batch', { commands }) });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.get('/api/commands', (req, res) => {
  res.json({ commands: TOOLS.map((t) => ({ name: t.name, description: t.description })) });
});

const httpServer = http.createServer(app);

// ---------------------------------------------------------------------------
// WebSocket (Figma plugin). Reject connections coming from web pages.
// ---------------------------------------------------------------------------
const wss = new WebSocketServer({
  server: httpServer,
  maxPayload: 256 * 1024 * 1024,
  verifyClient: ({ origin }) => !origin || origin === 'null' || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin),
});

wss.on('connection', (ws) => {
  let channelId = null;
  ws.on('message', (raw) => {
    let d;
    try { d = JSON.parse(raw.toString()); } catch { return; }

    if (d.t === 'j' && d.c) {
      channelId = String(d.c).toUpperCase().trim();
      if (!channels.has(channelId)) {
        channels.set(channelId, { plugin: null, apiKey: genApiKey() });
        saveChannels();
      }
      const ch = channels.get(channelId);
      ch.plugin = ws;
      log('JOIN', `Plugin joined channel "${channelId}"`);
      wsSend(ws, { t: 'jd', c: channelId, k: ch.apiKey });
      return;
    }
    if (d.t === 'm' && d.m) return resolvePending(d.m);
    if (d.t === 'p') return wsSend(ws, { t: 'po' });
  });
  ws.on('close', () => {
    if (!channelId) return;
    const ch = channels.get(channelId);
    if (ch && ch.plugin === ws) ch.plugin = null;
    log('LEAVE', `Plugin left channel "${channelId}"`);
  });
  ws.on('error', (e) => log('WS_ERR', e.message));
});

// ---------------------------------------------------------------------------
// MCP tools
// ---------------------------------------------------------------------------
let mcpChannel = null;

function pickChannel() {
  if (mcpChannel && wsReady((channels.get(mcpChannel) || {}).plugin)) return mcpChannel;
  const live = connected();
  if (live.length === 1) { mcpChannel = live[0]; return mcpChannel; }
  if (live.length > 1) throw new Error(`Several Figma files are connected (${live.join(', ')}). Call join_channel with one of them.`);
  throw new Error('No Figma plugin is connected. In Figma open Plugins > Development > AI Bridge and keep it open.');
}

const ok = (data) => ({ content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data, null, 2) }] });
const fail = (e) => ({ isError: true, content: [{ type: 'text', text: e.message || String(e) }] });

const spec = z.any().describe('Node spec object, or an array of specs');
const ids = z.array(z.string());

const TOOLS = [
  {
    name: 'join_channel',
    description: 'Optional. Pick a Figma channel when several files are connected. With one connected file every tool auto-joins.',
    shape: { channelId: z.string().min(1) },
    handler: async ({ channelId }) => {
      const id = channelId.trim().toUpperCase();
      if (!channels.has(id)) throw new Error(`Channel "${id}" not found`);
      mcpChannel = id;
      return `Joined "${id}". Plugin connected: ${wsReady(channels.get(id).plugin)}`;
    },
  },
  { name: 'get_document_info', description: 'File name, pages, top-level frames on the current page and the selection.', shape: {} },
  { name: 'get_selection', description: 'Deep description of the selected nodes (layout, fills, text, components).', shape: { depth: z.number().int().min(0).max(12).optional() } },
  {
    name: 'dump_tree',
    description: 'Design-faithful JSON of a node and its descendants: position, size, fills, strokes, radius, effects, auto layout, text styling, component instances, variable and style bindings. Use this to read existing designs. Large results are saved to a file.',
    shape: { nodeId: z.string().optional(), depth: z.number().int().min(0).max(30).optional(), maxNodes: z.number().int().optional(), svg: z.boolean().optional(), expandInstances: z.boolean().optional() },
  },
  { name: 'get_node_info', description: 'Describe one node (default depth 1).', shape: { nodeId: z.string(), depth: z.number().int().optional() } },
  {
    name: 'find_nodes',
    description: 'Search nodes by name substring, regex, type list or text content.',
    shape: { name: z.string().optional(), regex: z.string().optional(), types: z.array(z.string()).optional(), text: z.string().optional(), scopeId: z.string().optional(), scope: z.enum(['page', 'document']).optional(), limit: z.number().int().optional() },
  },
  { name: 'list_pages', description: 'List pages.', shape: {} },
  { name: 'set_page', description: 'Switch the current page.', shape: { pageId: z.string().optional(), name: z.string().optional() } },
  { name: 'create_page', description: 'Create a page.', shape: { name: z.string() } },
  { name: 'organize_sections', description: 'Create top-level sections and move frames into them in a grid. sections:[{name,nodeIds,cols?}]; optional startX,startY,gapBetween,cols,gapX,gapY,padX,padTop,padBottom,frameW,frameH,fill.', shape: { sections: z.array(z.object({ name: z.string(), nodeIds: z.array(z.string()), cols: z.number().int().optional() })), startX: z.number().optional(), startY: z.number().optional(), gapBetween: z.number().optional(), cols: z.number().int().optional(), gapX: z.number().optional(), gapY: z.number().optional(), padX: z.number().optional(), padTop: z.number().optional(), padBottom: z.number().optional(), frameW: z.number().optional(), frameH: z.number().optional(), fill: z.string().optional() } },
  { name: 'get_fonts', description: 'List available font families and styles. Use before choosing fonts.', shape: { query: z.string().optional(), limit: z.number().int().optional() } },
  { name: 'get_styles', description: 'Local paint, text and effect styles with their values.', shape: {} },
  { name: 'get_variables', description: 'Variable collections, modes and values.', shape: {} },
  { name: 'get_local_components', description: 'Components and component sets with variant options and properties.', shape: { limit: z.number().int().optional() } },
  { name: 'get_design_system', description: 'Start here: styles, variables and components of the file in one call.', shape: {} },
  { name: 'scan_text_nodes', description: 'All text nodes under a node or the page.', shape: { nodeId: z.string().optional() } },
  {
    name: 'build_from_spec',
    description:
      'Create one or more designs from a JSON spec in a single call. Node: {type: frame|rect|ellipse|line|polygon|star|text|component|component_set|group|instance|svg, name, x, y, w, h, fill, stroke, strokeWidth, strokeAlign, radius, opacity, effects, clip, layout:{dir:row|col, gap, padding, align, cross, wrap}, text:{chars,size,family,weight|style,lineHeight,letterSpacing,align,color}, children:[...]}. ' +
      'w/h take numbers or "hug"/"fill". Colors are hex. fill/stroke also accept {variable:"name"} or gradients {type:"linear",angle,stops:[{pos,color}]}; fillStyle/textStyle/effectStyle apply styles by name. Instances: {type:"instance", component:"name|id", variant:{..}, props:{..}, overrides:{LayerName:"text"|{props}}}. Shapes and frames are transparent unless fill is set. Top-level nodes are placed beside existing content when x/y are omitted.',
    shape: { spec: spec, parentId: z.string().optional(), select: z.boolean().optional() },
  },
  { name: 'update_node', description: 'Change properties of an existing node. props use the same keys as a spec (fill, stroke, radius, layout, text, w, h, ...).', shape: { nodeId: z.string(), props: z.record(z.any()) } },
  { name: 'update_nodes', description: 'Apply several update_node edits at once.', shape: { updates: z.array(z.object({ nodeId: z.string(), props: z.record(z.any()) })) } },
  { name: 'svg_to_node', description: 'Create vector nodes from SVG markup (icons, illustrations).', shape: { svg: z.string(), parentId: z.string().optional(), x: z.number().optional(), y: z.number().optional(), name: z.string().optional() } },
  { name: 'clone_node', description: 'Duplicate a node.', shape: { nodeId: z.string(), parentId: z.string().optional(), x: z.number().optional(), y: z.number().optional(), name: z.string().optional() } },
  { name: 'reparent', description: 'Move a node into another parent.', shape: { nodeId: z.string(), parentId: z.string(), index: z.number().int().optional() } },
  { name: 'group_nodes', description: 'Group nodes.', shape: { nodeIds: ids, name: z.string().optional() } },
  { name: 'ungroup_node', description: 'Ungroup a group.', shape: { nodeId: z.string() } },
  { name: 'delete_nodes', description: 'Delete nodes by id.', shape: { nodeIds: ids } },
  { name: 'make_component', description: 'Turn a frame/node into a component.', shape: { nodeId: z.string() } },
  { name: 'make_variants', description: 'Combine components into a variant set. Name them "Prop=Value".', shape: { nodeIds: ids, name: z.string().optional(), parentId: z.string().optional() } },
  {
    name: 'create_styles',
    description: 'Create or update styles. paint:[{name, fill}], text:[{name, family, weight|style, size, lineHeight, letterSpacing}], effect:[{name, effects}].',
    shape: { paint: z.array(z.any()).optional(), text: z.array(z.any()).optional(), effect: z.array(z.any()).optional() },
  },
  {
    name: 'create_variables',
    description: 'Create or update variables in a collection: variables:[{name, type?, value | values:{modeName:value}, scopes?, description?}]. Color values are hex; {alias:"other/name"} links variables.',
    shape: { collection: z.string(), modes: z.array(z.string()).optional(), variables: z.array(z.any()) },
  },
  { name: 'set_prototype', description: 'Add a click-through prototype link between two frames.', shape: { nodeId: z.string(), destinationId: z.string(), trigger: z.string().optional(), transition: z.string().optional(), duration: z.number().optional() } },
  {
    name: 'export_frames',
    description: 'Render nodes (default: selection, else top-level frames) and save them as images on disk. Returns file paths. Read the files to look at the result and compare it with the intent.',
    shape: { nodeIds: z.array(z.string()).optional(), format: z.enum(['PNG', 'JPG', 'SVG', 'PDF']).optional(), scale: z.number().optional(), max: z.number().int().optional() },
  },
  {
    name: 'audit_node',
    description: 'Check a node or page against design hygiene: hard-coded colors, text without styles, off-grid spacing, fractional sizes, default layer names, small tap targets.',
    shape: { nodeId: z.string().optional(), grid: z.number().optional(), minTarget: z.number().optional(), cap: z.number().int().optional() },
  },
  { name: 'set_focus', description: 'Select nodes and zoom the viewport to them.', shape: { nodeIds: z.array(z.string()).optional(), nodeId: z.string().optional() } },
  {
    name: 'execute_batch',
    description: 'Run several commands in one round trip: commands:[{type, params}].',
    shape: { commands: z.array(z.object({ type: z.string(), params: z.record(z.any()).optional() })) },
  },
];

if (ALLOW_CODE) {
  TOOLS.push({
    name: 'execute_code',
    description: 'Run JavaScript inside the Figma plugin. `figma`, `args` and helpers `h` (build, dump, getNode, parseColor) are in scope; return a JSON-serialisable value. Use only when no other tool fits.',
    shape: { code: z.string(), args: z.any().optional() },
  });
}

const mcp = new McpServer({ name: 'figma-ai-bridge', version: '2.0.0' });

for (const t of TOOLS) {
  mcp.tool(t.name, t.description, t.shape, async (params) => {
    try {
      if (t.handler) return ok(await t.handler(params));
      return ok(await run(pickChannel(), t.name, params));
    } catch (e) {
      return fail(e);
    }
  });
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
httpServer.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    log('FATAL', `Port ${PORT} is already in use. Another AI Bridge is probably running; stop it, or set PORT.`);
  } else {
    log('FATAL', e.message);
  }
  process.exit(1);
});

httpServer.listen(PORT, HOST, () => {
  log('START', `AI Bridge v2 on ${HOST}:${PORT}  (ws + REST)`);
  log('START', `Exports -> ${EXPORT_DIR}`);
  if (ALLOW_CODE) log('START', 'execute_code is ENABLED');
});

mcp.connect(new StdioServerTransport()).then(() => log('MCP', 'MCP server ready on stdio'));

process.on('SIGINT', () => { wss.close(); httpServer.close(); process.exit(0); });
