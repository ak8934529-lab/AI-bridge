// AI Bridge v2 - Figma plugin sandbox (code.js)
//
// Receives commands from ui.html (which relays them from the local server),
// runs them against the Figma API and sends results back.
//
// Written for documentAccess "dynamic-page": every node / style / variable
// lookup uses the async API.
//
// Colors in specs: hex strings ("#1F2937", "#1F293780") or {r,g,b,a} in 0-255.
// Sizes: w / h accept a number, "hug", "fill" or "fixed".

figma.showUI(__html__, { width: 300, height: 460, title: 'AI Bridge', themeColors: true });

const KEY_CH = 'aib_channel';
const KEY_URL = 'aib_url';

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

const r2 = (n) => Math.round(n * 100) / 100;
const h2 = (n) => Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, '0');
const isNum = (v) => typeof v === 'number' && isFinite(v);

function toHex(c, a) {
  let s = '#' + h2(c.r) + h2(c.g) + h2(c.b);
  if (a !== undefined && a < 0.999) s += h2(a);
  return s;
}

function parseColor(v) {
  if (v && typeof v === 'object' && 'r' in v) {
    return {
      color: { r: v.r / 255, g: v.g / 255, b: v.b / 255 },
      opacity: v.a === undefined ? 1 : v.a,
    };
  }
  const s = String(v === undefined || v === null ? '' : v).trim().toLowerCase();
  if (s === 'transparent' || s === 'none') return { color: { r: 0, g: 0, b: 0 }, opacity: 0 };
  const m = /^#?([0-9a-f]{3,8})$/.exec(s);
  if (!m) throw new Error('Bad color: ' + v);
  let x = m[1];
  if (x.length === 3 || x.length === 4) x = x.split('').map((c) => c + c).join('');
  if (x.length !== 6 && x.length !== 8) throw new Error('Bad color: ' + v);
  return {
    color: {
      r: parseInt(x.slice(0, 2), 16) / 255,
      g: parseInt(x.slice(2, 4), 16) / 255,
      b: parseInt(x.slice(4, 6), 16) / 255,
    },
    opacity: x.length === 8 ? parseInt(x.slice(6, 8), 16) / 255 : 1,
  };
}

function safe(fn, fallback) {
  try {
    return fn();
  } catch (e) {
    return fallback;
  }
}

function newCtx() {
  return { warnings: [], vars: null, styles: {}, comps: null, varNames: new Map(), styleNames: new Map() };
}

async function getNode(id) {
  if (!id) throw new Error('nodeId is required');
  const n = await figma.getNodeByIdAsync(id);
  if (!n) throw new Error('Node not found: ' + id);
  return n;
}

function pageOf(n) {
  let p = n;
  while (p && p.type !== 'PAGE') p = p.parent;
  return p;
}

function brief(n, depth) {
  const o = { id: n.id, name: n.name, type: n.type };
  if ('width' in n) { o.w = r2(n.width); o.h = r2(n.height); }
  if (depth > 0 && 'children' in n && n.children.length) {
    o.children = n.children.map((c) => brief(c, depth - 1));
  } else if ('children' in n && n.children.length) {
    o.childCount = n.children.length;
  }
  return o;
}

// ---------------------------------------------------------------------------
// Fonts
// ---------------------------------------------------------------------------

const fontOk = new Set();
const WEIGHTS = {
  100: 'Thin', 200: 'Extra Light', 300: 'Light', 400: 'Regular', 500: 'Medium',
  600: 'Semi Bold', 700: 'Bold', 800: 'Extra Bold', 900: 'Black',
};

function styleCandidates(style) {
  const a = [style, style.replace(/\s+/g, ''), style.replace(/([a-z])([A-Z])/g, '$1 $2')];
  return a.filter((x, i) => a.indexOf(x) === i);
}

async function loadFont(f) {
  const k = f.family + '|' + f.style;
  if (fontOk.has(k)) return;
  await figma.loadFontAsync(f);
  fontOk.add(k);
}

// Loads the requested font, falling back to Inter with a warning.
async function ensureFont(family, style, ctx) {
  const wanted = styleCandidates(style);
  const tries = wanted.map((s) => ({ family: family, style: s }));
  if (family !== 'Inter') wanted.forEach((s) => tries.push({ family: 'Inter', style: s }));
  tries.push({ family: 'Inter', style: 'Regular' });
  for (const f of tries) {
    try {
      await loadFont(f);
      if (f.family !== family || wanted.indexOf(f.style) === -1) {
        ctx.warnings.push('Font ' + family + ' ' + style + ' unavailable, used ' + f.family + ' ' + f.style);
      }
      return f;
    } catch (e) { /* try next */ }
  }
  throw new Error('No font could be loaded for ' + family + ' ' + style);
}

async function loadNodeFonts(node) {
  if (node.fontName !== figma.mixed) {
    await loadFont(node.fontName);
    return;
  }
  const segs = node.getStyledTextSegments(['fontName']);
  for (const s of segs) await loadFont(s.fontName);
}

// ---------------------------------------------------------------------------
// Paints, effects, styles, variables
// ---------------------------------------------------------------------------

async function loadVars(ctx) {
  if (ctx.vars) return;
  ctx.vars = new Map();
  try {
    const list = await figma.variables.getLocalVariablesAsync();
    for (const v of list) {
      ctx.vars.set(v.name, v);
      ctx.vars.set(v.id, v);
    }
  } catch (e) {
    ctx.warnings.push('Variables unavailable: ' + e.message);
  }
}

async function findVar(name, ctx) {
  await loadVars(ctx);
  return ctx.vars.get(name) || null;
}

async function varName(id, ctx) {
  if (ctx.varNames.has(id)) return ctx.varNames.get(id);
  let name = id;
  try {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (v) name = v.name;
  } catch (e) { /* keep id */ }
  ctx.varNames.set(id, name);
  return name;
}

async function styleByName(kind, name, ctx) {
  if (!ctx.styles[kind]) {
    ctx.styles[kind] =
      kind === 'paint' ? await figma.getLocalPaintStylesAsync()
      : kind === 'text' ? await figma.getLocalTextStylesAsync()
      : await figma.getLocalEffectStylesAsync();
  }
  return ctx.styles[kind].find((s) => s.name === name || s.id === name) || null;
}

async function styleName(id, ctx) {
  if (!id || id === figma.mixed) return null;
  if (ctx.styleNames.has(id)) return ctx.styleNames.get(id);
  let name = null;
  try {
    const s = await figma.getStyleByIdAsync(id);
    if (s) name = s.name;
  } catch (e) { /* ignore */ }
  ctx.styleNames.set(id, name);
  return name;
}

function gradientPaint(f) {
  const kind = { linear: 'GRADIENT_LINEAR', radial: 'GRADIENT_RADIAL', angular: 'GRADIENT_ANGULAR', diamond: 'GRADIENT_DIAMOND' }[f.type];
  const stops = (f.stops || []).map((s, i, a) => {
    const c = parseColor(s.color);
    return {
      position: s.pos !== undefined ? s.pos : (a.length > 1 ? i / (a.length - 1) : 0),
      color: { r: c.color.r, g: c.color.g, b: c.color.b, a: c.opacity * (s.opacity === undefined ? 1 : s.opacity) },
    };
  });
  // angle: 0 = left to right, 90 = top to bottom
  const th = ((f.angle || 0) * Math.PI) / 180;
  const a = Math.cos(th);
  const b = Math.sin(th);
  return {
    type: kind,
    gradientStops: stops,
    gradientTransform: [[a, b, 0.5 - 0.5 * (a + b)], [-b, a, 0.5 - 0.5 * (a - b)]],
  };
}

async function resolvePaint(v, ctx) {
  if (v === null || v === undefined || v === 'none' || v === false) return null;
  if (typeof v === 'string') {
    const c = parseColor(v);
    return { type: 'SOLID', color: c.color, opacity: c.opacity };
  }
  if (v.variable) {
    const base = { type: 'SOLID', color: { r: 0, g: 0, b: 0 } };
    const vr = await findVar(v.variable, ctx);
    if (!vr) {
      ctx.warnings.push('Variable not found: ' + v.variable);
      return base;
    }
    return figma.variables.setBoundVariableForPaint(base, 'color', vr);
  }
  if (['linear', 'radial', 'angular', 'diamond'].indexOf(v.type) !== -1) return gradientPaint(v);
  if (v.type === 'image') {
    const img = figma.createImage(figma.base64Decode(v.base64));
    return { type: 'IMAGE', imageHash: img.hash, scaleMode: v.scaleMode || 'FILL' };
  }
  if (v.type === 'solid' || v.color) {
    const c = parseColor(v.color);
    return { type: 'SOLID', color: c.color, opacity: (v.opacity === undefined ? 1 : v.opacity) * c.opacity };
  }
  if (typeof v.type === 'string' && v.type === v.type.toUpperCase()) return v; // raw Figma paint
  throw new Error('Unsupported paint: ' + JSON.stringify(v).slice(0, 80));
}

async function resolvePaints(v, ctx) {
  if (v === null || v === undefined || v === 'none' || v === false) return [];
  const arr = Array.isArray(v) ? v : [v];
  const out = [];
  for (const x of arr) {
    const p = await resolvePaint(x, ctx);
    if (p) out.push(p);
  }
  return out;
}

function resolveEffects(list) {
  const out = [];
  for (const e of list || []) {
    const t = String(e.type || '').toLowerCase();
    if (t === 'shadow' || t === 'drop-shadow' || t === 'inner-shadow') {
      const c = parseColor(e.color || '#00000040');
      out.push({
        type: t === 'inner-shadow' ? 'INNER_SHADOW' : 'DROP_SHADOW',
        color: { r: c.color.r, g: c.color.g, b: c.color.b, a: c.opacity },
        offset: { x: e.x || 0, y: e.y === undefined ? 4 : e.y },
        radius: e.blur === undefined ? 8 : e.blur,
        spread: e.spread || 0,
        visible: true,
        blendMode: 'NORMAL',
      });
    } else if (t === 'blur' || t === 'layer-blur') {
      out.push({ type: 'LAYER_BLUR', radius: e.radius || 8, visible: true });
    } else if (t === 'bg-blur' || t === 'background-blur') {
      out.push({ type: 'BACKGROUND_BLUR', radius: e.radius || 8, visible: true });
    } else if (e.type && e.type === String(e.type).toUpperCase()) {
      out.push(e); // raw Figma effect
    } else {
      throw new Error('Unsupported effect: ' + JSON.stringify(e).slice(0, 80));
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Property application (shared by build_from_spec and update_node)
// ---------------------------------------------------------------------------

const ALIGN = {
  start: 'MIN', min: 'MIN', center: 'CENTER', end: 'MAX', max: 'MAX',
  between: 'SPACE_BETWEEN', 'space-between': 'SPACE_BETWEEN', baseline: 'BASELINE',
};

function normPad(p) {
  if (isNum(p)) return { t: p, r: p, b: p, l: p };
  if (Array.isArray(p)) {
    if (p.length === 2) return { t: p[0], r: p[1], b: p[0], l: p[1] };
    if (p.length === 4) return { t: p[0], r: p[1], b: p[2], l: p[3] };
    if (p.length === 1) return { t: p[0], r: p[0], b: p[0], l: p[0] };
  }
  if (p && typeof p === 'object') {
    return {
      t: p.t !== undefined ? p.t : (p.top !== undefined ? p.top : p.y),
      r: p.r !== undefined ? p.r : (p.right !== undefined ? p.right : p.x),
      b: p.b !== undefined ? p.b : (p.bottom !== undefined ? p.bottom : p.y),
      l: p.l !== undefined ? p.l : (p.left !== undefined ? p.left : p.x),
    };
  }
  throw new Error('Bad padding: ' + JSON.stringify(p));
}

async function applyLayout(node, l, ctx) {
  if (!('layoutMode' in node)) {
    ctx.warnings.push(node.type + ' "' + node.name + '" cannot have auto layout');
    return;
  }
  const dir = l.dir || l.mode;
  if (dir) {
    const m = { row: 'HORIZONTAL', horizontal: 'HORIZONTAL', col: 'VERTICAL', column: 'VERTICAL', vertical: 'VERTICAL', none: 'NONE' }[String(dir).toLowerCase()];
    if (!m) throw new Error('Bad layout dir: ' + dir);
    node.layoutMode = m;
  }
  if (node.layoutMode === 'NONE') return;
  if (l.wrap !== undefined) node.layoutWrap = l.wrap ? 'WRAP' : 'NO_WRAP';
  if (l.gap === 'auto') node.primaryAxisAlignItems = 'SPACE_BETWEEN';
  else if (l.gap !== undefined) node.itemSpacing = l.gap;
  if (l.rowGap !== undefined && node.layoutWrap === 'WRAP') node.counterAxisSpacing = l.rowGap;
  if (l.padding !== undefined) {
    const p = normPad(l.padding);
    node.paddingTop = p.t; node.paddingRight = p.r; node.paddingBottom = p.b; node.paddingLeft = p.l;
  }
  if (l.align) {
    if (!ALIGN[l.align]) throw new Error('Bad align: ' + l.align);
    node.primaryAxisAlignItems = ALIGN[l.align];
  }
  if (l.cross) {
    if (!ALIGN[l.cross] || l.cross === 'between') throw new Error('Bad cross align: ' + l.cross);
    node.counterAxisAlignItems = ALIGN[l.cross];
  }
}

function lineHeightOf(v) {
  if (v === 'auto') return { unit: 'AUTO' };
  if (typeof v === 'string' && v.slice(-1) === '%') return { unit: 'PERCENT', value: parseFloat(v) };
  return { unit: 'PIXELS', value: Number(v) };
}

function letterSpacingOf(v) {
  if (typeof v === 'string' && v.slice(-1) === '%') return { unit: 'PERCENT', value: parseFloat(v) };
  return { unit: 'PIXELS', value: Number(v) };
}

async function applyText(node, p, ctx) {
  const t = p.text;
  const o = typeof t === 'string' || isNum(t) ? { chars: String(t) } : (t || {});
  await loadNodeFonts(node);

  const wantsFont = o.family || o.style || o.weight !== undefined || o.italic !== undefined;
  if (wantsFont) {
    const cur = node.fontName !== figma.mixed ? node.fontName : null;
    const fam = o.family || (cur ? cur.family : 'Inter');
    let sty = o.style || (o.weight !== undefined ? (WEIGHTS[o.weight] || 'Regular') : (cur ? cur.style : 'Regular'));
    if (o.italic && !/italic/i.test(sty)) sty = sty === 'Regular' ? 'Italic' : sty + ' Italic';
    node.fontName = await ensureFont(fam, sty, ctx);
  }
  if (o.chars !== undefined) node.characters = String(o.chars);
  if (o.size !== undefined) node.fontSize = o.size;
  if (o.lineHeight !== undefined) node.lineHeight = lineHeightOf(o.lineHeight);
  if (o.letterSpacing !== undefined) node.letterSpacing = letterSpacingOf(o.letterSpacing);
  if (o.align) node.textAlignHorizontal = { left: 'LEFT', center: 'CENTER', right: 'RIGHT', justify: 'JUSTIFIED' }[o.align] || 'LEFT';
  if (o.valign) node.textAlignVertical = { top: 'TOP', center: 'CENTER', bottom: 'BOTTOM' }[o.valign] || 'TOP';
  if (o.case) node.textCase = { upper: 'UPPER', lower: 'LOWER', title: 'TITLE', none: 'ORIGINAL' }[o.case] || 'ORIGINAL';
  if (o.decoration) node.textDecoration = { underline: 'UNDERLINE', strike: 'STRIKETHROUGH', none: 'NONE' }[o.decoration] || 'NONE';
  if (o.paragraphSpacing !== undefined) node.paragraphSpacing = o.paragraphSpacing;
  if (o.maxLines !== undefined) { node.textTruncation = 'ENDING'; node.maxLines = o.maxLines; }
  const styleRef = o.style_ref || p.textStyle;
  if (styleRef) {
    const s = await styleByName('text', styleRef, ctx);
    if (!s) ctx.warnings.push('Text style not found: ' + styleRef);
    else {
      await figma.loadFontAsync(s.fontName);
      await node.setTextStyleIdAsync(s.id);
    }
  }
}

async function applyProps(node, p, ctx) {
  if (p.name !== undefined) node.name = String(p.name);
  if (p.visible !== undefined) node.visible = !!p.visible;
  if (p.locked !== undefined) node.locked = !!p.locked;

  if (p.layout) await applyLayout(node, p.layout, ctx);
  if (p.clip !== undefined && 'clipsContent' in node) node.clipsContent = !!p.clip;

  if (node.type === 'TEXT' && (p.text !== undefined || p.textStyle)) await applyText(node, p, ctx);

  // numeric size (keywords are handled by applySizing)
  const w = isNum(p.w) ? p.w : undefined;
  const h = isNum(p.h) ? p.h : undefined;
  if ((w !== undefined || h !== undefined) && 'resize' in node) {
    node.resize(w !== undefined ? w : node.width, h !== undefined ? h : node.height);
  }
  if (isNum(p.x) && 'x' in node) node.x = p.x;
  if (isNum(p.y) && 'y' in node) node.y = p.y;
  if (isNum(p.rotation) && 'rotation' in node) node.rotation = p.rotation;
  if (isNum(p.opacity) && 'opacity' in node) node.opacity = Math.max(0, Math.min(1, p.opacity));
  if (p.blend && 'blendMode' in node) node.blendMode = String(p.blend).toUpperCase().replace(/-/g, '_');

  // fills (text color is an alias for fill)
  const textColor = typeof p.text === 'object' && p.text ? p.text.color : undefined;
  const fillSpec = p.fill !== undefined ? p.fill : (p.color !== undefined ? p.color : textColor);
  if (fillSpec !== undefined && 'fills' in node) node.fills = await resolvePaints(fillSpec, ctx);

  if (p.stroke !== undefined && 'strokes' in node) node.strokes = await resolvePaints(p.stroke, ctx);
  if (p.strokeWidth !== undefined && 'strokeWeight' in node) {
    if (isNum(p.strokeWidth)) node.strokeWeight = p.strokeWidth;
    else if (p.strokeWidth && 'strokeTopWeight' in node) {
      const s = p.strokeWidth;
      node.strokeTopWeight = s.top || 0; node.strokeRightWeight = s.right || 0;
      node.strokeBottomWeight = s.bottom || 0; node.strokeLeftWeight = s.left || 0;
    }
  }
  if (p.strokeAlign && 'strokeAlign' in node) node.strokeAlign = String(p.strokeAlign).toUpperCase();
  if (p.dash && 'dashPattern' in node) node.dashPattern = p.dash;

  if (p.radius !== undefined && 'cornerRadius' in node) {
    const r = p.radius;
    if (isNum(r)) node.cornerRadius = r;
    else if (Array.isArray(r) && r.length === 4) {
      node.topLeftRadius = r[0]; node.topRightRadius = r[1]; node.bottomRightRadius = r[2]; node.bottomLeftRadius = r[3];
    } else if (r && typeof r === 'object') {
      node.topLeftRadius = r.tl || 0; node.topRightRadius = r.tr || 0; node.bottomRightRadius = r.br || 0; node.bottomLeftRadius = r.bl || 0;
    }
  }
  if (p.effects !== undefined && 'effects' in node) node.effects = resolveEffects(p.effects);

  if (p.constraints && 'constraints' in node) {
    node.constraints = {
      horizontal: String(p.constraints.h || 'MIN').toUpperCase(),
      vertical: String(p.constraints.v || 'MIN').toUpperCase(),
    };
  }
  if (p.absolute !== undefined && 'layoutPositioning' in node) {
    node.layoutPositioning = p.absolute ? 'ABSOLUTE' : 'AUTO';
  }

  // styles by name
  if (p.fillStyle) {
    const s = await styleByName('paint', p.fillStyle, ctx);
    if (s && 'setFillStyleIdAsync' in node) await node.setFillStyleIdAsync(s.id);
    else ctx.warnings.push('Paint style not found: ' + p.fillStyle);
  }
  if (p.strokeStyle) {
    const s = await styleByName('paint', p.strokeStyle, ctx);
    if (s && 'setStrokeStyleIdAsync' in node) await node.setStrokeStyleIdAsync(s.id);
    else ctx.warnings.push('Paint style not found: ' + p.strokeStyle);
  }
  if (p.effectStyle) {
    const s = await styleByName('effect', p.effectStyle, ctx);
    if (s && 'setEffectStyleIdAsync' in node) await node.setEffectStyleIdAsync(s.id);
    else ctx.warnings.push('Effect style not found: ' + p.effectStyle);
  }

  // numeric variable bindings: { cornerRadius: 'radius/md', itemSpacing: 'space/4', ... }
  if (p.bind) {
    for (const field of Object.keys(p.bind)) {
      const v = await findVar(p.bind[field], ctx);
      if (!v) { ctx.warnings.push('Variable not found: ' + p.bind[field]); continue; }
      try { node.setBoundVariable(field, v); }
      catch (e) { ctx.warnings.push('Cannot bind ' + field + ': ' + e.message); }
    }
  }
}

async function applySizing(node, p, ctx) {
  const parent = node.parent;
  const inAL = parent && 'layoutMode' in parent && parent.layoutMode !== 'NONE';
  const hs = typeof p.w === 'string' ? p.w.toLowerCase() : null;
  const vs = typeof p.h === 'string' ? p.h.toLowerCase() : null;

  const setAxis = (axis, val) => {
    const prop = axis === 'h' ? 'layoutSizingHorizontal' : 'layoutSizingVertical';
    if (val === 'fill') {
      if (!inAL) { ctx.warnings.push('"fill" ignored on "' + node.name + '": parent has no auto layout'); return; }
      node[prop] = 'FILL';
    } else if (val === 'hug') {
      if (node.type === 'TEXT' || ('layoutMode' in node && node.layoutMode !== 'NONE')) node[prop] = 'HUG';
      else ctx.warnings.push('"hug" ignored on "' + node.name + '": needs auto layout or text');
    } else if (val === 'fixed') {
      node[prop] = 'FIXED';
    } else {
      throw new Error('Bad size keyword: ' + val);
    }
  };
  if (hs) setAxis('h', hs);
  if (vs) setAxis('v', vs);

  if (node.type === 'TEXT' && isNum(p.w) && p.h === undefined) node.textAutoResize = 'HEIGHT';
}

// ---------------------------------------------------------------------------
// Components
// ---------------------------------------------------------------------------

async function indexComponents(ctx) {
  if (ctx.comps) return ctx.comps;
  await figma.loadAllPagesAsync();
  ctx.comps = figma.root.findAllWithCriteria({ types: ['COMPONENT', 'COMPONENT_SET'] });
  return ctx.comps;
}

async function findComponent(spec, ctx) {
  if (spec.componentKey) {
    try { return await figma.importComponentByKeyAsync(spec.componentKey); }
    catch (e) { return await figma.importComponentSetByKeyAsync(spec.componentKey); }
  }
  const ref = spec.component;
  if (!ref) throw new Error('instance needs "component" (id or name)');
  if (/^\d+:\d+$/.test(ref) || ref.indexOf(';') !== -1) {
    const n = await figma.getNodeByIdAsync(ref);
    if (n && (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET')) return n;
  }
  const list = await indexComponents(ctx);
  const hits = list.filter((c) => c.name === ref && !(c.parent && c.parent.type === 'COMPONENT_SET'));
  if (!hits.length) throw new Error('Component not found: ' + ref);
  if (hits.length > 1) ctx.warnings.push('Several components named "' + ref + '", used the first');
  return hits[0];
}

function propKey(inst, name) {
  const keys = Object.keys(inst.componentProperties);
  if (keys.indexOf(name) !== -1) return name;
  const hit = keys.find((k) => k.split('#')[0] === name);
  return hit || null;
}

async function makeInstance(spec, ctx) {
  const comp = await findComponent(spec, ctx);
  const base = comp.type === 'COMPONENT_SET' ? comp.defaultVariant : comp;
  const inst = base.createInstance();
  const props = Object.assign({}, spec.variant || {}, spec.props || {});
  const resolved = {};
  for (const k of Object.keys(props)) {
    const key = propKey(inst, k);
    if (key) resolved[key] = props[k];
    else ctx.warnings.push('Component property not found: ' + k);
  }
  if (Object.keys(resolved).length) inst.setProperties(resolved);
  return inst;
}

async function applyOverrides(inst, overrides, ctx) {
  for (const layer of Object.keys(overrides || {})) {
    const ov = typeof overrides[layer] === 'string' ? { text: overrides[layer] } : overrides[layer];
    const targets = inst.findAll((n) => n.name === layer);
    if (!targets.length) { ctx.warnings.push('Override layer not found: ' + layer); continue; }
    for (const t of targets) {
      if (ov.swap && 'swapComponent' in t) {
        const c = await findComponent({ component: ov.swap }, ctx);
        t.swapComponent(c.type === 'COMPONENT_SET' ? c.defaultVariant : c);
      }
      await applyProps(t, ov, ctx);
    }
  }
}

// ---------------------------------------------------------------------------
// Spec builder
// ---------------------------------------------------------------------------

function createByType(t) {
  switch (t) {
    case 'frame': return figma.createFrame();
    case 'rect': case 'rectangle': return figma.createRectangle();
    case 'ellipse': case 'circle': return figma.createEllipse();
    case 'line': return figma.createLine();
    case 'polygon': return figma.createPolygon();
    case 'star': return figma.createStar();
    case 'text': return figma.createText();
    case 'component': return figma.createComponent();
    default: throw new Error('Unknown node type: ' + t);
  }
}

const DEFAULT_NAMES = { frame: 'Frame', rect: 'Rectangle', rectangle: 'Rectangle', ellipse: 'Ellipse', circle: 'Ellipse', line: 'Line', polygon: 'Polygon', star: 'Star', text: 'Text', component: 'Component' };

function autoPlace(node) {
  const kids = figma.currentPage.children.filter((c) => c !== node);
  if (!kids.length) { node.x = 0; node.y = 0; return; }
  let maxR = -Infinity;
  let minY = Infinity;
  for (const k of kids) {
    maxR = Math.max(maxR, k.x + k.width);
    minY = Math.min(minY, k.y);
  }
  node.x = maxR + 120;
  node.y = minY;
}

async function build(spec, parent, ctx, top) {
  if (!spec || typeof spec !== 'object') throw new Error('Spec must be an object');
  const t = String(spec.type || 'frame').toLowerCase();
  let node;

  if (t === 'component_set') {
    const comps = [];
    for (const c of spec.children || []) comps.push(await build(Object.assign({}, c, { type: 'component' }), parent, ctx, false));
    if (!comps.length) throw new Error('component_set needs children');
    node = figma.combineAsVariants(comps, parent);
    if (spec.name) node.name = spec.name;
    const rest = Object.assign({}, spec);
    delete rest.children;
    await applyProps(node, rest, ctx);
    if (top && spec.x === undefined && spec.y === undefined && parent === figma.currentPage) autoPlace(node);
    return node;
  }

  if (t === 'group') {
    const kids = [];
    for (const c of spec.children || []) kids.push(await build(c, parent, ctx, false));
    if (!kids.length) throw new Error('group needs children');
    node = figma.group(kids, parent);
    if (spec.name) node.name = spec.name;
    return node;
  }

  if (t === 'instance') node = await makeInstance(spec, ctx);
  else if (t === 'svg') node = figma.createNodeFromSvg(spec.svg);
  else node = createByType(t);

  parent.appendChild(node);
  node.name = spec.name !== undefined ? String(spec.name) : (DEFAULT_NAMES[t] || node.name);

  // Created shapes and frames are transparent unless a fill is given.
  if (spec.fill === undefined && spec.color === undefined && 'fills' in node &&
      ['frame', 'rect', 'rectangle', 'ellipse', 'circle', 'polygon', 'star', 'component'].indexOf(t) !== -1) {
    node.fills = [];
  }
  if (t === 'text') await loadNodeFonts(node);

  await applyProps(node, spec, ctx);

  if (t === 'instance') await applyOverrides(node, spec.overrides, ctx);

  if (Array.isArray(spec.children) && 'appendChild' in node) {
    for (const c of spec.children) await build(c, node, ctx, false);
  }

  await applySizing(node, spec, ctx);

  if (top && parent === figma.currentPage && spec.x === undefined && spec.y === undefined) autoPlace(node);
  return node;
}

// ---------------------------------------------------------------------------
// Reading: tree dump
// ---------------------------------------------------------------------------

const VECTOR_TYPES = ['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'POLYGON', 'LINE'];

async function paintOut(p, ctx) {
  if (p.visible === false) return { visible: false, type: p.type };
  if (p.type === 'SOLID') {
    const bound = p.boundVariables && p.boundVariables.color;
    const hex = toHex(p.color, p.opacity === undefined ? 1 : p.opacity);
    if (!bound) return hex;
    return { color: hex, variable: await varName(bound.id, ctx) };
  }
  if (p.type.indexOf('GRADIENT') === 0) {
    return {
      type: p.type.slice(9).toLowerCase(),
      stops: p.gradientStops.map((s) => ({ pos: r2(s.position), color: toHex(s.color, s.color.a) })),
    };
  }
  if (p.type === 'IMAGE') return { type: 'image', scaleMode: p.scaleMode, hash: p.imageHash };
  return { type: p.type };
}

async function paintsOut(list, ctx) {
  const out = [];
  for (const p of list) out.push(await paintOut(p, ctx));
  return out;
}

async function boundOut(n, ctx) {
  const bv = safe(() => n.boundVariables, null);
  if (!bv) return null;
  const out = {};
  for (const k of Object.keys(bv)) {
    if (k === 'fills' || k === 'strokes') continue; // reported on the paints
    const v = bv[k];
    const first = Array.isArray(v) ? v[0] : v;
    if (first && first.id) out[k] = await varName(first.id, ctx);
  }
  return Object.keys(out).length ? out : null;
}

async function dump(n, o, depth, st, ctx) {
  st.count++;
  const out = { id: n.id, name: n.name, type: n.type };
  if (n.visible === false) out.visible = false;
  if (n.locked) out.locked = true;
  if ('x' in n) { out.x = r2(n.x); out.y = r2(n.y); }
  if ('width' in n) { out.w = r2(n.width); out.h = r2(n.height); }
  if (n.rotation) out.rotation = r2(n.rotation);
  if ('opacity' in n && n.opacity !== 1) out.opacity = r2(n.opacity);
  if ('blendMode' in n && n.blendMode !== 'PASS_THROUGH' && n.blendMode !== 'NORMAL') out.blend = n.blendMode;

  if ('fills' in n && n.fills !== figma.mixed && n.fills.length) out.fill = await paintsOut(n.fills, ctx);
  const fs = await styleName(safe(() => n.fillStyleId, ''), ctx);
  if (fs) out.fillStyle = fs;
  if ('strokes' in n && n.strokes.length) {
    out.stroke = await paintsOut(n.strokes, ctx);
    if (n.strokeWeight !== figma.mixed) out.strokeWidth = n.strokeWeight;
    else if ('strokeTopWeight' in n) out.strokeWidth = { top: n.strokeTopWeight, right: n.strokeRightWeight, bottom: n.strokeBottomWeight, left: n.strokeLeftWeight };
    if (n.strokeAlign && n.strokeAlign !== 'INSIDE') out.strokeAlign = n.strokeAlign;
    if (n.dashPattern && n.dashPattern.length) out.dash = n.dashPattern;
  }
  const ss = await styleName(safe(() => n.strokeStyleId, ''), ctx);
  if (ss) out.strokeStyle = ss;

  if ('cornerRadius' in n) {
    if (n.cornerRadius === figma.mixed) out.radius = [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius];
    else if (n.cornerRadius) out.radius = n.cornerRadius;
  }
  if ('effects' in n && n.effects.length) {
    out.effects = n.effects.map((e) => {
      if (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') {
        return { type: e.type === 'DROP_SHADOW' ? 'shadow' : 'inner-shadow', x: e.offset.x, y: e.offset.y, blur: e.radius, spread: e.spread || 0, color: toHex(e.color, e.color.a) };
      }
      return { type: e.type, radius: e.radius };
    });
  }
  const es = await styleName(safe(() => n.effectStyleId, ''), ctx);
  if (es) out.effectStyle = es;

  if ('clipsContent' in n && n.clipsContent) out.clip = true;

  if ('layoutMode' in n && n.layoutMode !== 'NONE') {
    const l = { dir: n.layoutMode === 'HORIZONTAL' ? 'row' : 'col', gap: n.itemSpacing };
    l.padding = [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft];
    l.align = n.primaryAxisAlignItems;
    l.cross = n.counterAxisAlignItems;
    if (n.layoutWrap === 'WRAP') { l.wrap = true; l.rowGap = n.counterAxisSpacing; }
    l.sizing = [n.primaryAxisSizingMode, n.counterAxisSizingMode];
    out.layout = l;
  }
  const par = n.parent;
  const parentAL = par && 'layoutMode' in par && par.layoutMode !== 'NONE';
  if (parentAL && 'layoutSizingHorizontal' in n) out.sizing = [n.layoutSizingHorizontal, n.layoutSizingVertical];
  if ('layoutPositioning' in n && n.layoutPositioning === 'ABSOLUTE') out.absolute = true;
  if (!parentAL && 'constraints' in n && par && par.type === 'FRAME') {
    out.constraints = { h: n.constraints.horizontal, v: n.constraints.vertical };
  }

  const bound = await boundOut(n, ctx);
  if (bound) out.bind = bound;

  if (n.type === 'TEXT') {
    out.text = { chars: n.characters };
    if (n.fontName !== figma.mixed) {
      out.text.family = n.fontName.family;
      out.text.style = n.fontName.style;
      out.text.size = n.fontSize;
      const lh = n.lineHeight;
      out.text.lineHeight = lh.unit === 'AUTO' ? 'auto' : (lh.unit === 'PERCENT' ? r2(lh.value) + '%' : r2(lh.value));
      const ls = n.letterSpacing;
      if (ls.value) out.text.letterSpacing = ls.unit === 'PERCENT' ? r2(ls.value) + '%' : r2(ls.value);
      if (n.textCase !== 'ORIGINAL') out.text.case = n.textCase.toLowerCase();
      if (n.textDecoration !== 'NONE') out.text.decoration = n.textDecoration.toLowerCase();
    } else {
      out.text.segments = n.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'lineHeight']).slice(0, 20).map((s) => ({
        chars: s.characters, family: s.fontName.family, style: s.fontName.style, size: s.fontSize,
        color: s.fills && s.fills[0] && s.fills[0].type === 'SOLID' ? toHex(s.fills[0].color) : undefined,
      }));
    }
    out.text.align = n.textAlignHorizontal.toLowerCase();
    if (n.textAlignVertical !== 'TOP') out.text.valign = n.textAlignVertical.toLowerCase();
    out.text.autoResize = n.textAutoResize;
    const ts = await styleName(safe(() => n.textStyleId, ''), ctx);
    if (ts) out.textStyle = ts;
  }

  if (n.type === 'INSTANCE') {
    const main = await n.getMainComponentAsync();
    if (main) {
      out.component = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : main.name;
      out.componentId = main.id;
      if (main.parent && main.parent.type === 'COMPONENT_SET') out.variant = safe(() => main.variantProperties, undefined);
    }
    // Broken or outdated component sets can make Figma throw while reading
    // instance properties. Keep the rest of the node tree inspectable.
    const props = safe(() => {
      const cp = n.componentProperties;
      return Object.keys(cp).map((k) => [k, cp[k].value]);
    }, null);
    if (props === null) {
      out.propsWarning = 'Component properties unavailable';
    } else if (props.length) {
      out.props = {};
      for (const [k, value] of props) out.props[k.split('#')[0]] = value;
    }
  }
  if (n.type === 'COMPONENT') {
    if (n.description) out.description = n.description;
    if (n.parent && n.parent.type === 'COMPONENT_SET') out.variant = safe(() => n.variantProperties, undefined);
  }
  if (n.type === 'COMPONENT_SET') {
    out.variantOptions = safe(() => n.variantGroupProperties, undefined);
    if (n.description) out.description = n.description;
  }

  if (o.svg && VECTOR_TYPES.indexOf(n.type) !== -1) {
    try {
      const svg = await n.exportAsync({ format: 'SVG_STRING' });
      if (svg.length <= 6000) out.svg = svg;
    } catch (e) { /* ignore */ }
  }

  if ('children' in n && n.children.length) {
    const stop = VECTOR_TYPES.indexOf(n.type) !== -1 || n.type === 'BOOLEAN_OPERATION' ||
      (n.type === 'INSTANCE' && o.expandInstances === false);
    if (depth > 0 && !stop && st.count < o.maxNodes) {
      out.children = [];
      for (const c of n.children) {
        if (st.count >= o.maxNodes) { out.truncated = true; break; }
        out.children.push(await dump(c, o, depth - 1, st, ctx));
      }
    } else {
      out.childCount = n.children.length;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

function withWarnings(result, ctx) {
  if (ctx.warnings.length) return { result: result, warnings: ctx.warnings };
  return result;
}

const cmd = {
  // ---- Read --------------------------------------------------------------

  get_document_info: async () => ({
    name: figma.root.name,
    page: figma.currentPage.name,
    pageId: figma.currentPage.id,
    pages: figma.root.children.map((p) => ({ id: p.id, name: p.name })),
    topLevel: figma.currentPage.children.map((c) => brief(c, 0)),
    selection: figma.currentPage.selection.map((s) => brief(s, 0)),
  }),

  get_selection: async ({ depth = 3 } = {}) => {
    const ctx = newCtx();
    const o = { maxNodes: 600 };
    const out = [];
    for (const n of figma.currentPage.selection) out.push(await dump(n, o, depth, { count: 0 }, ctx));
    return out;
  },

  // Deep, design-faithful dump of a node and its descendants.
  dump_tree: async ({ nodeId, depth = 8, maxNodes = 1500, svg = false, expandInstances = true } = {}) => {
    const ctx = newCtx();
    const n = nodeId ? await getNode(nodeId) : figma.currentPage;
    const st = { count: 0 };
    const out = await dump(n, { maxNodes, svg, expandInstances }, depth, st, ctx);
    return st.count >= maxNodes ? { truncated: true, tree: out } : out;
  },

  get_node_info: async ({ nodeId, depth = 1 }) => {
    const ctx = newCtx();
    return dump(await getNode(nodeId), { maxNodes: 300 }, depth, { count: 0 }, ctx);
  },

  find_nodes: async ({ name, regex, types, text, scopeId, scope, limit = 50 } = {}) => {
    let root;
    if (scopeId) root = await getNode(scopeId);
    else if (scope === 'document') { await figma.loadAllPagesAsync(); root = figma.root; }
    else root = figma.currentPage;
    const re = regex ? new RegExp(regex, 'i') : null;
    const nm = name ? String(name).toLowerCase() : null;
    const tx = text ? String(text).toLowerCase() : null;
    const tset = types ? types.map((t) => String(t).toUpperCase()) : null;
    const hits = root.findAll((n) => {
      if (tset && tset.indexOf(n.type) === -1) return false;
      if (nm && n.name.toLowerCase().indexOf(nm) === -1) return false;
      if (re && !re.test(n.name)) return false;
      if (tx && !(n.type === 'TEXT' && n.characters.toLowerCase().indexOf(tx) !== -1)) return false;
      return true;
    });
    return {
      total: hits.length,
      nodes: hits.slice(0, limit).map((n) => {
        const o = brief(n, 0);
        const pg = pageOf(n);
        if (pg) o.page = pg.name;
        if (n.type === 'TEXT') o.chars = n.characters.slice(0, 80);
        return o;
      }),
    };
  },

  list_pages: async () => figma.root.children.map((p) => ({ id: p.id, name: p.name, current: p === figma.currentPage })),

  set_page: async ({ pageId, name }) => {
    const p = pageId ? await getNode(pageId) : figma.root.children.find((x) => x.name === name);
    if (!p || p.type !== 'PAGE') throw new Error('Page not found');
    await figma.setCurrentPageAsync(p);
    return { id: p.id, name: p.name };
  },

  create_page: async ({ name }) => {
    const p = figma.createPage();
    p.name = name;
    return { id: p.id, name: p.name };
  },

  organize_sections: async ({ sections, startX = 0, startY = 0, gapBetween = 400, cols = 3, gapX = 380, gapY = 300, padX = 160, padTop = 140, padBottom = 160, frameW = 1366, frameH = 768, fill }) => {
    const out = [];
    let y = startY;
    for (const sec of sections) {
      const c = sec.cols || cols;
      const section = figma.createSection();
      section.name = sec.name;
      section.x = startX;
      section.y = y;
      if (fill) section.fills = [{ type: 'SOLID', color: parseColor(fill).color }];
      const nodes = [];
      for (const id of sec.nodeIds) {
        const n = await figma.getNodeByIdAsync(id);
        if (n) nodes.push(n);
      }
      const rows = Math.ceil(nodes.length / c) || 1;
      const w = padX * 2 + c * frameW + (c - 1) * gapX;
      const h = padTop + rows * frameH + (rows - 1) * gapY + padBottom;
      section.resizeWithoutConstraints(w, h);
      nodes.forEach((n, i) => {
        section.appendChild(n);
        n.x = padX + (i % c) * (frameW + gapX);
        n.y = padTop + Math.floor(i / c) * (frameH + gapY);
      });
      out.push({ id: section.id, name: section.name, count: nodes.length, w, h });
      y += h + gapBetween;
    }
    return out;
  },

  get_fonts: async ({ query, limit = 60 } = {}) => {
    const all = await figma.listAvailableFontsAsync();
    const fam = {};
    for (const f of all) {
      const k = f.fontName.family;
      if (query && k.toLowerCase().indexOf(String(query).toLowerCase()) === -1) continue;
      (fam[k] = fam[k] || []).push(f.fontName.style);
    }
    return Object.keys(fam).slice(0, limit).map((k) => ({ family: k, styles: fam[k] }));
  },

  get_styles: async () => {
    const ctx = newCtx();
    const paint = [];
    for (const s of await figma.getLocalPaintStylesAsync()) {
      paint.push({ id: s.id, name: s.name, paints: await paintsOut(s.paints, ctx) });
    }
    const text = (await figma.getLocalTextStylesAsync()).map((s) => ({
      id: s.id, name: s.name, family: s.fontName.family, style: s.fontName.style, size: s.fontSize,
      lineHeight: s.lineHeight.unit === 'AUTO' ? 'auto' : (s.lineHeight.unit === 'PERCENT' ? r2(s.lineHeight.value) + '%' : r2(s.lineHeight.value)),
      letterSpacing: s.letterSpacing.value ? (s.letterSpacing.unit === 'PERCENT' ? r2(s.letterSpacing.value) + '%' : r2(s.letterSpacing.value)) : 0,
    }));
    const effect = (await figma.getLocalEffectStylesAsync()).map((s) => ({
      id: s.id, name: s.name,
      effects: s.effects.map((e) => (e.offset
        ? { type: e.type, x: e.offset.x, y: e.offset.y, blur: e.radius, spread: e.spread || 0, color: toHex(e.color, e.color.a) }
        : { type: e.type, radius: e.radius })),
    }));
    return { paint, text, effect };
  },

  get_variables: async () => {
    const ctx = newCtx();
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    const out = [];
    for (const c of cols) {
      const modes = c.modes.map((m) => ({ id: m.modeId, name: m.name }));
      const vars = [];
      for (const id of c.variableIds) {
        const v = await figma.variables.getVariableByIdAsync(id);
        if (!v) continue;
        const values = {};
        for (const m of modes) {
          const val = v.valuesByMode[m.id];
          if (val && typeof val === 'object' && 'r' in val) values[m.name] = toHex(val, val.a);
          else if (val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS') values[m.name] = { alias: await varName(val.id, ctx) };
          else values[m.name] = val;
        }
        vars.push({ id: v.id, name: v.name, type: v.resolvedType, values: values });
      }
      out.push({ id: c.id, name: c.name, modes: modes.map((m) => m.name), variables: vars });
    }
    return out;
  },

  get_local_components: async ({ limit = 400 } = {}) => {
    const ctx = newCtx();
    const list = await indexComponents(ctx);
    const out = [];
    for (const c of list) {
      if (c.parent && c.parent.type === 'COMPONENT_SET') continue;
      const o = { id: c.id, name: c.name, type: c.type, page: (pageOf(c) || {}).name };
      if (c.description) o.description = c.description;
      if (c.type === 'COMPONENT_SET') {
        o.variantOptions = safe(() => c.variantGroupProperties, undefined);
        o.variants = c.children.length;
      }
      const defs = safe(() => c.componentPropertyDefinitions, null);
      if (defs) {
        o.props = {};
        for (const k of Object.keys(defs)) {
          const d = defs[k];
          o.props[k.split('#')[0]] = d.type === 'VARIANT' ? d.variantOptions : d.type + ' (default ' + d.defaultValue + ')';
        }
      }
      out.push(o);
      if (out.length >= limit) break;
    }
    return out;
  },

  // One compact call that tells Claude what the file's design system contains.
  get_design_system: async () => ({
    file: figma.root.name,
    styles: await cmd.get_styles(),
    variables: await cmd.get_variables(),
    components: await cmd.get_local_components({ limit: 200 }),
  }),

  scan_text_nodes: async ({ nodeId } = {}) => {
    const root = nodeId ? await getNode(nodeId) : figma.currentPage;
    if (!('findAll' in root)) return [];
    return root.findAll((n) => n.type === 'TEXT').map((n) => ({ id: n.id, name: n.name, chars: n.characters }));
  },

  // ---- Write: build and edit --------------------------------------------

  // spec: one node spec or an array. Children nest under "children".
  build_from_spec: async ({ spec, parentId, select = true }) => {
    const ctx = newCtx();
    const parent = parentId ? await getNode(parentId) : figma.currentPage;
    if (!('appendChild' in parent)) throw new Error('parentId cannot have children');
    const specs = Array.isArray(spec) ? spec : [spec];
    const made = [];
    for (const s of specs) made.push(await build(s, parent, ctx, true));
    if (select) {
      figma.currentPage.selection = made;
      figma.viewport.scrollAndZoomIntoView(made);
    }
    return withWarnings(made.map((n) => brief(n, 6)), ctx);
  },

  // props use the same keys as a spec (fill, stroke, radius, layout, text, w, h ...)
  update_node: async ({ nodeId, props }) => {
    const ctx = newCtx();
    const n = await getNode(nodeId);
    await applyProps(n, props || {}, ctx);
    if (props && props.overrides && n.type === 'INSTANCE') await applyOverrides(n, props.overrides, ctx);
    await applySizing(n, props || {}, ctx);
    return withWarnings(brief(n, 0), ctx);
  },

  update_nodes: async ({ updates }) => {
    const out = [];
    for (const u of updates) {
      try { out.push({ nodeId: u.nodeId, ok: true, result: await cmd.update_node(u) }); }
      catch (e) { out.push({ nodeId: u.nodeId, ok: false, error: e.message }); }
    }
    return out;
  },

  svg_to_node: async ({ svg, parentId, x, y, name }) => {
    const n = figma.createNodeFromSvg(svg);
    const parent = parentId ? await getNode(parentId) : figma.currentPage;
    parent.appendChild(n);
    if (name) n.name = name;
    if (isNum(x)) n.x = x;
    if (isNum(y)) n.y = y;
    return brief(n, 1);
  },

  clone_node: async ({ nodeId, parentId, x, y, name }) => {
    const n = await getNode(nodeId);
    const c = n.clone();
    if (parentId) (await getNode(parentId)).appendChild(c);
    if (isNum(x)) c.x = x;
    if (isNum(y)) c.y = y;
    if (!parentId && !isNum(x)) c.x = n.x + n.width + 40;
    if (name) c.name = name;
    return brief(c, 0);
  },

  reparent: async ({ nodeId, parentId, index }) => {
    const n = await getNode(nodeId);
    const p = await getNode(parentId);
    if (!('insertChild' in p)) throw new Error('Parent cannot have children');
    p.insertChild(index !== undefined ? index : p.children.length, n);
    return brief(n, 0);
  },

  group_nodes: async ({ nodeIds, name = 'Group' }) => {
    const nodes = [];
    for (const id of nodeIds) nodes.push(await getNode(id));
    const g = figma.group(nodes, nodes[0].parent);
    g.name = name;
    return brief(g, 1);
  },

  ungroup_node: async ({ nodeId }) => {
    const n = await getNode(nodeId);
    if (n.type !== 'GROUP') throw new Error('Not a GROUP');
    return { ungrouped: figma.ungroup(n).map((c) => c.id) };
  },

  delete_nodes: async ({ nodeIds }) => {
    const out = [];
    for (const id of nodeIds) {
      const n = await figma.getNodeByIdAsync(id);
      if (n) { n.remove(); out.push(id); }
    }
    return { deleted: out };
  },

  make_component: async ({ nodeId }) => {
    const n = await getNode(nodeId);
    const c = figma.createComponentFromNode(n);
    return brief(c, 1);
  },

  make_variants: async ({ nodeIds, name, parentId }) => {
    const comps = [];
    for (const id of nodeIds) comps.push(await getNode(id));
    const parent = parentId ? await getNode(parentId) : comps[0].parent;
    const set = figma.combineAsVariants(comps, parent);
    if (name) set.name = name;
    return brief(set, 1);
  },

  // ---- Write: design system ---------------------------------------------

  create_styles: async ({ paint = [], text = [], effect = [] }) => {
    const ctx = newCtx();
    const made = { paint: [], text: [], effect: [] };
    for (const p of paint) {
      const s = (await styleByName('paint', p.name, ctx)) || figma.createPaintStyle();
      s.name = p.name;
      s.paints = await resolvePaints(p.fill, ctx);
      made.paint.push(s.name);
    }
    for (const t of text) {
      const s = (await styleByName('text', t.name, ctx)) || figma.createTextStyle();
      s.name = t.name;
      s.fontName = await ensureFont(t.family || 'Inter', t.style || (t.weight ? WEIGHTS[t.weight] : 'Regular') || 'Regular', ctx);
      if (t.size !== undefined) s.fontSize = t.size;
      if (t.lineHeight !== undefined) s.lineHeight = lineHeightOf(t.lineHeight);
      if (t.letterSpacing !== undefined) s.letterSpacing = letterSpacingOf(t.letterSpacing);
      made.text.push(s.name);
    }
    for (const e of effect) {
      const s = (await styleByName('effect', e.name, ctx)) || figma.createEffectStyle();
      s.name = e.name;
      s.effects = resolveEffects(e.effects);
      made.effect.push(s.name);
    }
    return withWarnings(made, ctx);
  },

  // variables: [{ name, type?, value | values:{modeName: value}, scopes?, description? }]
  create_variables: async ({ collection, modes, variables }) => {
    const ctx = newCtx();
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    let col = cols.find((c) => c.name === collection);
    if (!col) col = figma.variables.createVariableCollection(collection);
    if (modes && modes.length) {
      col.renameMode(col.modes[0].modeId, modes[0]);
      for (const m of modes.slice(1)) {
        if (!col.modes.find((x) => x.name === m)) {
          try { col.addMode(m); } catch (e) { ctx.warnings.push('Cannot add mode ' + m + ': ' + e.message); }
        }
      }
    }
    const existing = await figma.variables.getLocalVariablesAsync();
    const done = [];
    for (const v of variables) {
      const sample = v.value !== undefined ? v.value : (v.values ? v.values[Object.keys(v.values)[0]] : undefined);
      const type = v.type || (typeof sample === 'number' ? 'FLOAT' : typeof sample === 'boolean' ? 'BOOLEAN'
        : (typeof sample === 'string' && /^#[0-9a-f]{3,8}$/i.test(sample) ? 'COLOR' : 'STRING'));
      let vr = existing.find((x) => x.name === v.name && x.variableCollectionId === col.id);
      if (!vr) vr = figma.variables.createVariable(v.name, col, type);
      const values = v.values || { [col.modes[0].name]: v.value };
      for (const mode of col.modes) {
        if (values[mode.name] === undefined) continue;
        let val = values[mode.name];
        if (type === 'COLOR' && typeof val === 'string') {
          const c = parseColor(val);
          val = { r: c.color.r, g: c.color.g, b: c.color.b, a: c.opacity };
        } else if (val && typeof val === 'object' && val.alias) {
          const target = await findVar(val.alias, ctx);
          if (!target) { ctx.warnings.push('Alias target not found: ' + val.alias); continue; }
          val = figma.variables.createVariableAlias(target);
        }
        vr.setValueForMode(mode.modeId, val);
      }
      if (v.scopes) vr.scopes = v.scopes;
      if (v.description) vr.description = v.description;
      done.push(v.name);
    }
    ctx.vars = null;
    return withWarnings({ collection: col.name, modes: col.modes.map((m) => m.name), variables: done }, ctx);
  },

  // ---- Prototype ---------------------------------------------------------

  set_prototype: async ({ nodeId, destinationId, trigger = 'ON_CLICK', transition = 'DISSOLVE', duration = 0.3 }) => {
    const n = await getNode(nodeId);
    const t = String(transition).toUpperCase();
    await n.setReactionsAsync([{
      trigger: { type: trigger },
      actions: [{
        type: 'NODE',
        destinationId: destinationId,
        navigation: 'NAVIGATE',
        transition: t === 'INSTANT' ? null : { type: t, duration: duration, easing: { type: 'EASE_OUT' } },
        preserveScrollPosition: false,
      }],
    }]);
    return { nodeId: nodeId, destinationId: destinationId };
  },

  // ---- Verify ------------------------------------------------------------

  // Returns images; the server saves them to disk and hands back file paths.
  export_frames: async ({ nodeIds, format = 'PNG', scale = 2, max = 20 } = {}) => {
    let nodes = [];
    if (nodeIds && nodeIds.length) for (const id of nodeIds) nodes.push(await getNode(id));
    else if (figma.currentPage.selection.length) nodes = figma.currentPage.selection.slice();
    else nodes = figma.currentPage.children.filter((c) => c.type === 'FRAME' || c.type === 'COMPONENT' || c.type === 'COMPONENT_SET');
    nodes = nodes.slice(0, max);
    const s = Math.max(0.1, Math.min(4, scale));
    const images = [];
    for (const n of nodes) {
      const fmt = String(format).toUpperCase();
      const bytes = await n.exportAsync(fmt === 'SVG' || fmt === 'PDF' ? { format: fmt } : { format: fmt, constraint: { type: 'SCALE', value: s } });
      images.push({ id: n.id, name: n.name, format: fmt, base64: figma.base64Encode(bytes) });
    }
    return { images: images };
  },

  // Design-guideline audit: hard-coded colors, unstyled text, off-grid spacing...
  audit_node: async ({ nodeId, grid = 4, minTarget = 32, cap = 25 } = {}) => {
    const root = nodeId ? await getNode(nodeId) : figma.currentPage;
    const nodes = ('findAll' in root ? root.findAll(() => true) : []).slice(0, 8000);
    if (root.type !== 'PAGE') nodes.unshift(root);
    const issues = { hardcodedFill: [], hardcodedStroke: [], textWithoutStyle: [], offGridSpacing: [], fractionalSize: [], defaultName: [], smallTarget: [] };
    const counts = {};
    const add = (k, item) => {
      counts[k] = (counts[k] || 0) + 1;
      if (issues[k].length < cap) issues[k].push(item);
    };
    const solid = (list) => Array.isArray(list) && list.some((p) => p.type === 'SOLID' && p.visible !== false);
    const paintBound = (list) => Array.isArray(list) && list.some((p) => p.boundVariables && p.boundVariables.color);
    for (const n of nodes) {
      if (n.visible === false) continue;
      const item = { id: n.id, name: n.name };
      if ('fills' in n && n.fills !== figma.mixed && solid(n.fills) && !safe(() => n.fillStyleId, '') && !paintBound(n.fills)) {
        add('hardcodedFill', Object.assign({ color: toHex(n.fills.find((p) => p.type === 'SOLID').color) }, item));
      }
      if ('strokes' in n && solid(n.strokes) && !safe(() => n.strokeStyleId, '') && !paintBound(n.strokes)) {
        add('hardcodedStroke', Object.assign({ color: toHex(n.strokes.find((p) => p.type === 'SOLID').color) }, item));
      }
      if (n.type === 'TEXT') {
        const ts = safe(() => n.textStyleId, '');
        if (!ts) add('textWithoutStyle', Object.assign({ chars: n.characters.slice(0, 40) }, item));
      }
      if ('layoutMode' in n && n.layoutMode !== 'NONE') {
        const vals = [n.itemSpacing, n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].filter((v) => v);
        if (vals.some((v) => v % grid !== 0)) add('offGridSpacing', Object.assign({ gap: n.itemSpacing, padding: [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft] }, item));
      }
      if ((n.type === 'FRAME' || n.type === 'INSTANCE' || n.type === 'COMPONENT') && 'width' in n &&
          (Math.abs(n.width - Math.round(n.width)) > 0.01 || Math.abs(n.height - Math.round(n.height)) > 0.01)) {
        add('fractionalSize', Object.assign({ w: r2(n.width), h: r2(n.height) }, item));
      }
      if (/^(Frame|Rectangle|Group|Ellipse|Vector|Line|Polygon|Star) \d+$/.test(n.name)) add('defaultName', item);
      if ((n.type === 'INSTANCE' || n.type === 'FRAME') && /button|btn|checkbox|radio|toggle|switch|icon-?button/i.test(n.name) &&
          (n.width < minTarget || n.height < minTarget)) {
        add('smallTarget', Object.assign({ w: r2(n.width), h: r2(n.height) }, item));
      }
    }
    return { scanned: nodes.length, counts: counts, samples: issues };
  },

  // ---- Viewport / misc ---------------------------------------------------

  set_focus: async ({ nodeIds, nodeId }) => {
    const ids = nodeIds || [nodeId];
    const nodes = [];
    for (const id of ids) nodes.push(await getNode(id));
    figma.currentPage.selection = nodes;
    figma.viewport.scrollAndZoomIntoView(nodes);
    return { focused: ids };
  },

  // Escape hatch: run JS inside the plugin. `figma`, `args` and helpers are in scope.
  execute_code: async ({ code, args }) => {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const ctx = newCtx();
    const helpers = {
      build: async (spec, parentId) => brief(await build(spec, parentId ? await getNode(parentId) : figma.currentPage, ctx, true), 6),
      dump: async (nodeId, depth) => dump(await getNode(nodeId), { maxNodes: 1500 }, depth === undefined ? 6 : depth, { count: 0 }, ctx),
      getNode: getNode, parseColor: parseColor, ensureFont: (f, s) => ensureFont(f, s, ctx), warnings: ctx.warnings,
    };
    let fn;
    try { fn = new AsyncFunction('figma', 'args', 'h', code); }
    catch (e) { throw new Error('Could not compile code (the plugin sandbox may block dynamic code): ' + e.message); }
    const result = await fn(figma, args || {}, helpers);
    return withWarnings(result === undefined ? null : result, ctx);
  },

  execute_batch: async ({ commands }) => {
    const results = [];
    for (const c of commands) {
      const h = cmd[c.type];
      if (!h || c.type === 'execute_batch') { results.push({ type: c.type, error: 'Unknown command' }); continue; }
      try { results.push({ type: c.type, result: await h(c.params || {}) }); }
      catch (e) { results.push({ type: c.type, error: e.message || String(e) }); }
    }
    return results;
  },
};

// ---------------------------------------------------------------------------
// Message handling (commands run one at a time, each is its own undo step)
// ---------------------------------------------------------------------------

function reply(commandId, commandType, result, error) {
  figma.ui.postMessage({
    type: 'result', commandId: commandId, commandType: commandType,
    success: !error, result: result === undefined ? null : result, error: error || null,
  });
}

async function handle(msg) {
  if (msg.type === 'init') {
    const savedChannel = await figma.clientStorage.getAsync(KEY_CH);
    const savedUrl = await figma.clientStorage.getAsync(KEY_URL);
    figma.ui.postMessage({ type: 'ready', savedChannel: savedChannel, savedUrl: savedUrl });
    return;
  }
  if (msg.type === 'save') {
    await figma.clientStorage.setAsync(KEY_CH, msg.channelId);
    await figma.clientStorage.setAsync(KEY_URL, msg.url);
    return;
  }
  if (msg.type === 'execute') {
    const c = msg.command;
    const handler = cmd[c.type];
    if (!handler) { reply(c.id, c.type, null, 'Unknown command: ' + c.type); return; }
    try {
      const result = await handler(c.params || {});
      figma.commitUndo();
      reply(c.id, c.type, result, null);
    } catch (e) {
      reply(c.id, c.type, null, e && e.message ? e.message : String(e));
    }
  }
}

let queue = Promise.resolve();
figma.ui.onmessage = (msg) => {
  queue = queue.then(() => handle(msg)).catch(() => {});
};

if (typeof module !== 'undefined') module.exports = { cmd: cmd, parseColor: parseColor };
