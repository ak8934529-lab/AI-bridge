// Offline tests: no Figma needed.
//   Part 1 runs plugin/code.js against a small fake Figma API.
//   Part 2 starts the real server and talks to it with a mock plugin.
// Run: node test/run.js

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const WebSocket = require('ws');

let passed = 0;
const failures = [];
async function test(name, fn) {
  try { await fn(); passed++; console.log('  ok   ' + name); }
  catch (e) { failures.push(name); console.log('  FAIL ' + name + '\n       ' + (e && e.stack ? e.stack.split('\n').slice(0, 3).join('\n       ') : e)); }
}

// ---------------------------------------------------------------------------
// Fake Figma
// ---------------------------------------------------------------------------
let seq = 0;
const nodes = new Map();

class N {
  constructor(type) {
    this.type = type; this.id = (seq++) + ':' + seq; this.name = type;
    this.children = []; this.parent = null;
    this.x = 0; this.y = 0; this.width = 100; this.height = 100;
    this.visible = true; this.locked = false; this.opacity = 1; this.rotation = 0; this.blendMode = 'PASS_THROUGH';
    this.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 1 }];
    this.strokes = []; this.strokeWeight = 1; this.strokeAlign = 'INSIDE'; this.dashPattern = [];
    this.effects = []; this.cornerRadius = 0;
    nodes.set(this.id, this);
    if (['FRAME', 'COMPONENT', 'INSTANCE', 'COMPONENT_SET'].includes(type)) {
      Object.assign(this, {
        layoutMode: 'NONE', itemSpacing: 0, paddingTop: 0, paddingRight: 0, paddingBottom: 0, paddingLeft: 0,
        primaryAxisAlignItems: 'MIN', counterAxisAlignItems: 'MIN', layoutWrap: 'NO_WRAP', counterAxisSpacing: 0,
        primaryAxisSizingMode: 'FIXED', counterAxisSizingMode: 'FIXED', clipsContent: false,
      });
    }
    if (type !== 'PAGE') {
      Object.assign(this, { layoutSizingHorizontal: 'FIXED', layoutSizingVertical: 'FIXED', layoutPositioning: 'AUTO', constraints: { horizontal: 'MIN', vertical: 'MIN' } });
    }
    if (type === 'TEXT') {
      Object.assign(this, {
        characters: '', fontName: { family: 'Inter', style: 'Regular' }, fontSize: 14,
        lineHeight: { unit: 'AUTO' }, letterSpacing: { unit: 'PIXELS', value: 0 },
        textAlignHorizontal: 'LEFT', textAlignVertical: 'TOP', textAutoResize: 'WIDTH_AND_HEIGHT',
        textCase: 'ORIGINAL', textDecoration: 'NONE',
      });
    }
    if (type === 'INSTANCE') { this.componentProperties = {}; }
  }
  appendChild(c) { if (c.parent) c.parent.children = c.parent.children.filter((x) => x !== c); c.parent = this; this.children.push(c); }
  insertChild(i, c) { this.appendChild(c); this.children.splice(i, 0, this.children.pop()); }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter((x) => x !== this); nodes.delete(this.id); }
  resize(w, h) { this.width = w; this.height = h; }
  findAll(fn) { const out = []; const walk = (n) => { for (const c of n.children) { if (!fn || fn(c)) out.push(c); walk(c); } }; walk(this); return out; }
  findAllWithCriteria({ types }) { return this.findAll((n) => types.includes(n.type)); }
  clone() { const c = new N(this.type); Object.assign(c, this, { id: c.id, parent: null, children: [] }); return c; }
  getStyledTextSegments() { return [{ characters: this.characters, fontName: this.fontName, fontSize: this.fontSize, fills: this.fills, lineHeight: this.lineHeight }]; }
  async setFillStyleIdAsync() {} async setStrokeStyleIdAsync() {} async setEffectStyleIdAsync() {} async setTextStyleIdAsync() {}
  setBoundVariable() {}
  async exportAsync() { return new Uint8Array([137, 80, 78, 71]); }
  createInstance() { const i = new N('INSTANCE'); i.mainComponent = this; i.name = this.name; i.width = this.width; i.height = this.height; for (const c of this.children) { const k = c.clone(); i.appendChild(k); } i.componentProperties = { 'Label#1:0': { type: 'TEXT', value: 'x' }, State: { type: 'VARIANT', value: 'Default' } }; return i; }
  async getMainComponentAsync() { return this.mainComponent || null; }
  setProperties(p) { for (const k of Object.keys(p)) this.componentProperties[k] = { type: 'x', value: p[k] }; }
  get variantProperties() { return null; }
}

const page = new N('PAGE'); page.name = 'Page 1'; page.selection = [];
const root = new N('DOCUMENT'); root.name = 'Test file'; root.children = [page]; page.parent = root;
const mixed = Symbol('mixed');
const posted = [];

global.__html__ = '<html></html>';
global.figma = {
  mixed, root, currentPage: page,
  showUI() {}, on() {}, commitUndo() {},
  ui: { postMessage: (m) => posted.push(m), onmessage: null },
  clientStorage: { getAsync: async () => null, setAsync: async () => {} },
  viewport: { scrollAndZoomIntoView() {} },
  createFrame: () => new N('FRAME'), createRectangle: () => new N('RECTANGLE'), createEllipse: () => new N('ELLIPSE'),
  createLine: () => new N('LINE'), createPolygon: () => new N('POLYGON'), createStar: () => new N('STAR'),
  createText: () => new N('TEXT'), createComponent: () => new N('COMPONENT'), createPage: () => new N('PAGE'),
  createPaintStyle: () => ({ name: '', paints: [] }), createTextStyle: () => ({ name: '' }), createEffectStyle: () => ({ name: '', effects: [] }),
  createNodeFromSvg: () => new N('FRAME'),
  combineAsVariants: (comps, parent) => { const s = new N('COMPONENT_SET'); parent.appendChild(s); comps.forEach((c) => s.appendChild(c)); return s; },
  group: (kids, parent) => { const g = new N('GROUP'); parent.appendChild(g); kids.forEach((k) => g.appendChild(k)); return g; },
  getNodeByIdAsync: async (id) => nodes.get(id) || null,
  loadAllPagesAsync: async () => {},
  loadFontAsync: async (f) => { if (f.family === 'Missing') throw new Error('nope'); },
  listAvailableFontsAsync: async () => [{ fontName: { family: 'Inter', style: 'Regular' } }],
  getLocalPaintStylesAsync: async () => [], getLocalTextStylesAsync: async () => [], getLocalEffectStylesAsync: async () => [],
  getStyleByIdAsync: async () => null,
  base64Encode: (b) => Buffer.from(b).toString('base64'), base64Decode: (s) => new Uint8Array(Buffer.from(s, 'base64')),
  variables: {
    getLocalVariablesAsync: async () => [], getLocalVariableCollectionsAsync: async () => [],
    getVariableByIdAsync: async () => null,
    setBoundVariableForPaint: (p) => p,
  },
};

const { cmd, parseColor } = require('../plugin/code.js');

async function part1() {
  console.log('Part 1: plugin logic against a fake Figma API');

  await test('parseColor handles hex, short hex, alpha and objects', () => {
    assert.deepStrictEqual(parseColor('#fff').color, { r: 1, g: 1, b: 1 });
    assert.strictEqual(Math.round(parseColor('#00000080').opacity * 100), 50);
    assert.strictEqual(parseColor({ r: 255, g: 0, b: 0 }).color.r, 1);
    assert.throws(() => parseColor('banana'));
  });

  let cardId;
  await test('build_from_spec builds a nested auto-layout card', async () => {
    const res = await cmd.build_from_spec({
      spec: {
        type: 'frame', name: 'Card', w: 320, h: 'hug', fill: '#FFFFFF', radius: 12,
        stroke: '#E5E7EB', strokeWidth: 1,
        effects: [{ type: 'shadow', y: 2, blur: 8, color: '#00000020' }],
        layout: { dir: 'col', gap: 8, padding: [16, 20] },
        children: [
          { type: 'text', name: 'Title', text: { chars: 'Hello', size: 18, weight: 600 }, color: '#111827', w: 'fill' },
          { type: 'rect', name: 'Bar', w: 'fill', h: 4, fill: { type: 'linear', angle: 0, stops: [{ pos: 0, color: '#2563EB' }, { pos: 1, color: '#7C3AED' }] } },
        ],
      },
    });
    const r = res.result || res;
    cardId = r[0].id;
    const card = nodes.get(cardId);
    assert.strictEqual(card.layoutMode, 'VERTICAL');
    assert.strictEqual(card.itemSpacing, 8);
    assert.strictEqual(card.paddingTop, 16); assert.strictEqual(card.paddingLeft, 20);
    assert.strictEqual(card.cornerRadius, 12);
    assert.strictEqual(card.effects[0].type, 'DROP_SHADOW');
    assert.strictEqual(card.layoutSizingVertical, 'HUG');
    const title = card.children[0];
    assert.strictEqual(title.characters, 'Hello');
    assert.strictEqual(title.fontSize, 18);
    assert.strictEqual(title.fontName.style, 'Semi Bold');
    assert.strictEqual(title.layoutSizingHorizontal, 'FILL');
    const bar = card.children[1];
    assert.strictEqual(bar.fills[0].type, 'GRADIENT_LINEAR');
    assert.strictEqual(bar.height, 4);
  });

  await test('frames are transparent unless a fill is given', async () => {
    const res = await cmd.build_from_spec({ spec: { type: 'frame', name: 'Empty', w: 50, h: 50 } });
    const f = nodes.get((res.result || res)[0].id);
    assert.deepStrictEqual(f.fills, []);
  });

  await test('top-level nodes are placed beside existing content', async () => {
    const a = nodes.get(cardId);
    const res = await cmd.build_from_spec({ spec: { type: 'frame', name: 'Next', w: 10, h: 10 } });
    const b = nodes.get((res.result || res)[0].id);
    assert.ok(b.x >= a.x + a.width, 'new frame should not overlap card');
  });

  await test('instances resolve by name, apply props and overrides', async () => {
    await cmd.build_from_spec({ spec: { type: 'component', name: 'Button', w: 100, h: 40, children: [{ type: 'text', name: 'Label', text: 'Go' }] } });
    const res = await cmd.build_from_spec({ spec: { type: 'instance', component: 'Button', name: 'Btn', props: { State: 'Hover' }, overrides: { Label: 'Save' } } });
    const inst = nodes.get((res.result || res)[0].id);
    assert.strictEqual(inst.componentProperties.State.value, 'Hover');
    assert.strictEqual(inst.children[0].characters, 'Save');
  });

  await test('unknown font falls back to Inter with a warning', async () => {
    const res = await cmd.build_from_spec({ spec: { type: 'text', text: { chars: 'x', family: 'Missing', weight: 700 } } });
    assert.ok(res.warnings && res.warnings.some((w) => /Missing/.test(w)), 'expected a font warning');
  });

  await test('dump_tree returns layout, fills, text and bindings compactly', async () => {
    const t = await cmd.dump_tree({ nodeId: cardId });
    assert.strictEqual(t.name, 'Card');
    assert.strictEqual(t.layout.dir, 'col');
    assert.deepStrictEqual(t.layout.padding, [16, 20, 16, 20]);
    assert.strictEqual(t.fill[0], '#ffffff');
    assert.strictEqual(t.radius, 12);
    assert.strictEqual(t.children[0].text.chars, 'Hello');
    assert.strictEqual(t.children[0].text.style, 'Semi Bold');
    assert.deepStrictEqual(t.children[0].sizing, ['FILL', 'FIXED']);
  });

  await test('dump_tree survives unavailable instance properties', async () => {
    const broken = new N('INSTANCE');
    Object.defineProperty(broken, 'componentProperties', { get() { throw new Error('Component set for node has existing errors'); } });
    const result = await cmd.dump_tree({ nodeId: broken.id });
    assert.strictEqual(result.propsWarning, 'Component properties unavailable');
  });

  await test('update_node edits properties', async () => {
    await cmd.update_node({ nodeId: cardId, props: { fill: '#000000', radius: [4, 4, 0, 0], name: 'Card v2' } });
    const c = nodes.get(cardId);
    assert.strictEqual(c.name, 'Card v2');
    assert.strictEqual(c.topLeftRadius, 4);
    assert.strictEqual(c.fills[0].color.r, 0);
  });

  await test('find_nodes searches by name and text', async () => {
    const byName = await cmd.find_nodes({ name: 'title' });
    assert.ok(byName.total >= 1);
    const byText = await cmd.find_nodes({ text: 'hello', types: ['TEXT'] });
    assert.strictEqual(byText.total, 1);
  });

  await test('audit_node flags hard-coded colors and default names', async () => {
    const a = await cmd.audit_node({});
    assert.ok(a.counts.hardcodedFill > 0);
    assert.ok(a.counts.textWithoutStyle > 0);
    assert.ok(a.scanned > 0);
  });

  await test('export_frames returns base64 images', async () => {
    const r = await cmd.export_frames({ nodeIds: [cardId] });
    assert.strictEqual(r.images.length, 1);
    assert.ok(r.images[0].base64.length > 0);
  });

  await test('create_variables and create_styles run without error', async () => {
    figma.variables.createVariableCollection = (n) => ({ id: 'c1', name: n, modes: [{ modeId: 'm1', name: 'Mode 1' }], renameMode(id, nm) { this.modes[0].name = nm; }, addMode() {}, variableIds: [] });
    figma.variables.createVariable = (name, col, type) => ({ id: 'v1', name, variableCollectionId: col.id, resolvedType: type, valuesByMode: {}, setValueForMode() {} });
    const v = await cmd.create_variables({ collection: 'Brand', variables: [{ name: 'color/primary', value: '#2563EB' }, { name: 'space/4', value: 16 }] });
    assert.deepStrictEqual((v.result || v).variables, ['color/primary', 'space/4']);
    const s = await cmd.create_styles({ text: [{ name: 'Body', size: 14, lineHeight: '150%' }], paint: [{ name: 'Primary', fill: '#2563EB' }] });
    assert.deepStrictEqual((s.result || s).text, ['Body']);
  });

  await test('execute_code runs JS with figma in scope', async () => {
    const r = await cmd.execute_code({ code: 'return { page: figma.currentPage.name, sum: args.a + args.b };', args: { a: 1, b: 2 } });
    assert.deepStrictEqual(r.result || r, { page: 'Page 1', sum: 3 });
  });

  await test('bad input fails with a readable error', async () => {
    await assert.rejects(() => cmd.build_from_spec({ spec: { type: 'frame', fill: 'banana' } }), /Bad color/);
    await assert.rejects(() => cmd.get_node_info({ nodeId: '999:999' }), /not found/);
  });

  await test('message handler runs commands in order and replies', async () => {
    posted.length = 0;
    figma.ui.onmessage({ type: 'execute', command: { id: 'a', type: 'get_document_info', params: {} } });
    figma.ui.onmessage({ type: 'execute', command: { id: 'b', type: 'nope', params: {} } });
    await new Promise((r) => setTimeout(r, 50));
    const ra = posted.find((m) => m.commandId === 'a');
    const rb = posted.find((m) => m.commandId === 'b');
    assert.ok(ra && ra.success && ra.result.name === 'Test file');
    assert.ok(rb && !rb.success && /Unknown command/.test(rb.error));
  });
}

// ---------------------------------------------------------------------------
// Server + mock plugin
// ---------------------------------------------------------------------------
const PORT = 3977;
const base = 'http://127.0.0.1:' + PORT;

async function waitForServer(child, stderr, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error('Test server exited before becoming ready: ' + stderr());
    try {
      const response = await fetch(base + '/status');
      if (response.ok) return;
      lastError = new Error('HTTP ' + response.status);
    } catch (e) { lastError = e; }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Test server did not become ready: ' + (lastError && lastError.message) + '\n' + stderr());
}

function rpcClient(child) {
  let buf = '';
  const waiters = new Map();
  child.stdout.on('data', (d) => {
    buf += d.toString();
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line) continue;
      try { const m = JSON.parse(line); if (m.id !== undefined && waiters.has(m.id)) { waiters.get(m.id)(m); waiters.delete(m.id); } } catch (e) { /* ignore */ }
    }
  });
  let id = 0;
  return {
    call(method, params) { const my = ++id; child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: my, method, params }) + '\n'); return new Promise((r) => waiters.set(my, r)); },
    notify(method) { child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method }) + '\n'); },
  };
}

async function part2() {
  console.log('Part 2: server + mock plugin');
  const exportDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aib-'));
  const child = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'index.js')], {
    env: Object.assign({}, process.env, { PORT: String(PORT), AIB_EXPORT_DIR: exportDir, AIB_INLINE_MAX: '2000' }),
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let stderr = '';
  child.stderr.on('data', (d) => { stderr += d.toString(); });

  const rpc = rpcClient(child);
  let ws; let apiKey;
  try {
    await waitForServer(child, () => stderr);
    // mock plugin
    ws = new WebSocket('ws://127.0.0.1:' + PORT);
    await new Promise((res, rej) => { ws.on('open', res); ws.on('error', rej); });
    apiKey = await new Promise((res) => {
      ws.on('message', (raw) => {
        const d = JSON.parse(raw.toString());
        if (d.t === 'jd') res(d.k);
        if (d.t === 'm') {
          const { i, t, p } = d.m;
          let r;
          if (t === 'get_document_info') r = { name: 'Mock file' };
          else if (t === 'export_frames') r = { images: [{ id: '1:1', name: 'Home / Hero', format: 'PNG', base64: Buffer.from('PNGDATA').toString('base64') }] };
          else if (t === 'dump_tree') r = { big: 'x'.repeat(5000) };
          else if (t === 'echo') r = p;
          ws.send(JSON.stringify({ t: 'm', c: 'MOCK01', m: { i, r, e: t === 'boom' ? 'exploded' : null } }));
        }
      });
      ws.send(JSON.stringify({ t: 'j', c: 'mock01' }));
    });

    const post = (type, params, key) => fetch(base + '/api/command', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key === undefined ? apiKey : key }, body: JSON.stringify({ type, params }) }).then(async (r) => ({ status: r.status, body: await r.json() }));

    await test('join issues an API key and /status shows the plugin', async () => {
      assert.match(apiKey, /^AIB-/);
      const s = await (await fetch(base + '/status')).json();
      assert.ok(s.channels.find((c) => c.id === 'MOCK01' && c.pluginConnected));
    });
    await test('REST command round-trips through the plugin', async () => {
      const r = await post('get_document_info', {});
      assert.strictEqual(r.status, 200); assert.strictEqual(r.body.result.name, 'Mock file');
    });
    await test('REST rejects missing and wrong keys', async () => {
      assert.strictEqual((await post('get_document_info', {}, '')).status, 401);
      assert.strictEqual((await post('get_document_info', {}, 'AIB-WRONG')).status, 403);
    });
    await test('plugin errors surface as failures', async () => {
      const r = await post('boom', {});
      assert.strictEqual(r.status, 500); assert.match(r.body.error, /exploded/);
    });
    await test('exported images are saved to disk and returned as paths', async () => {
      const r = await post('export_frames', {});
      const img = r.body.result.images[0];
      assert.ok(fs.existsSync(img.file));
      assert.strictEqual(fs.readFileSync(img.file).toString(), 'PNGDATA');
      assert.ok(!('base64' in img));
    });
    await test('oversized results are saved to a file with a preview', async () => {
      const r = await post('dump_tree', {});
      assert.ok(r.body.result.savedTo && fs.existsSync(r.body.result.savedTo));
      assert.ok(r.body.result.preview.length <= 1200);
    });
    await test('execute_code is blocked unless enabled', async () => {
      const r = await post('execute_code', { code: 'return 1' });
      assert.strictEqual(r.status, 500); assert.match(r.body.error, /AIB_ALLOW_CODE/);
    });
    await test('browser origins cannot connect to the WebSocket', async () => {
      await new Promise((res) => {
        const evil = new WebSocket('ws://127.0.0.1:' + PORT, { headers: { Origin: 'https://evil.example' } });
        evil.on('open', () => { evil.close(); assert.fail('evil origin was accepted'); });
        evil.on('error', () => res());
        evil.on('unexpected-response', () => res());
      });
    });

    await test('MCP: initialize and list tools', async () => {
      const init = await rpc.call('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
      assert.ok(init.result, 'initialize failed: ' + JSON.stringify(init));
      rpc.notify('notifications/initialized');
      const list = await rpc.call('tools/list', {});
      const names = list.result.tools.map((t) => t.name);
      for (const n of ['build_from_spec', 'dump_tree', 'export_frames', 'audit_node', 'get_design_system']) assert.ok(names.includes(n), 'missing tool ' + n);
      assert.ok(!names.includes('execute_code'), 'execute_code must be hidden by default');
    });
    await test('MCP: tool call auto-joins the single connected file', async () => {
      const r = await rpc.call('tools/call', { name: 'get_document_info', arguments: {} });
      assert.ok(!r.result.isError, JSON.stringify(r));
      assert.match(r.result.content[0].text, /Mock file/);
    });
  } finally {
    if (ws) ws.close();
    child.kill();
    fs.rmSync(exportDir, { recursive: true, force: true });
    try { fs.rmSync(path.join(__dirname, '..', 'server', 'channels.json'), { force: true }); } catch (e) { /* ignore */ }
  }
  if (failures.length) console.log('\nserver stderr:\n' + stderr);
}

(async () => {
  await part1();
  await part2();
  console.log(`\n${passed} passed, ${failures.length} failed`);
  process.exit(failures.length ? 1 : 0);
})();
