// Read-only inventory of the bw-sds Atomic page for the alignment map.
// Run with the Figma connector's use_figma tool on file SUjVLIdLVkZthMguGrGMBL.
// It changes nothing in the file. The return is capped at 64,000 bytes, so the
// output comes in chunks: set CHUNK to 0, 1, 2, ... until `of` chunks are read.
//
// One line per fact, fields separated by "|":
//   C|<id>|<SET or COMP>|<name>|<section name> <section id> > <section name> <section id>
//   V|<component set id>|<variant id>,<variant id>,...
//   P|<component id>|<property name>|<TYPE>|<default value>|<option>^<option>^...
// "|", "^" and line breaks inside a name or value are replaced by "/".
const CHUNK = 0;
const LIMIT = 45000;

const clean = (s) => String(s === undefined || s === null ? '' : s).replace(/[|^\r\n]/g, '/');
const page = await figma.getNodeByIdAsync('5009:110');
await figma.setCurrentPageAsync(page);
const all = page.findAllWithCriteria({ types: ['COMPONENT', 'COMPONENT_SET'] });
const lines = [];
for (const n of all) {
  if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') continue;
  let p = n.parent;
  let nested = false;
  const path = [];
  while (p && p.type !== 'PAGE') {
    if (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET' || p.type === 'INSTANCE') nested = true;
    if (p.type === 'SECTION') path.unshift(clean(p.name).trim() + ' ' + p.id);
    p = p.parent;
  }
  if (nested) continue;
  const isSet = n.type === 'COMPONENT_SET';
  lines.push(['C', n.id, isSet ? 'SET' : 'COMP', clean(n.name), path.join(' > ')].join('|'));
  if (isSet) lines.push(['V', n.id, n.children.map((c) => c.id).join(',')].join('|'));
  let defs = {};
  try {
    defs = n.componentPropertyDefinitions || {};
  } catch (e) {
    lines.push(['P', n.id, '__error', 'ERROR', clean(e).slice(0, 80), ''].join('|'));
  }
  for (const key of Object.keys(defs)) {
    const d = defs[key];
    lines.push(['P', n.id, clean(key.replace(/#\d+:\d+$/, '')), d.type, clean(d.defaultValue).slice(0, 40),
      (d.variantOptions || []).map(clean).join('^')].join('|'));
  }
}
const chunks = [];
let cur = [];
let size = 0;
for (const l of lines) {
  if (size + l.length + 1 > LIMIT && cur.length) {
    chunks.push(cur);
    cur = [];
    size = 0;
  }
  cur.push(l);
  size += l.length + 1;
}
if (cur.length) chunks.push(cur);
const out = chunks[CHUNK].join('\n');
let sum = 0;
for (let i = 0; i < out.length; i++) sum = (sum + out.charCodeAt(i)) % 1000000007;
return { chunk: CHUNK, of: chunks.length, totalLines: lines.length, lines: chunks[CHUNK].length, chars: out.length, sum, out };
