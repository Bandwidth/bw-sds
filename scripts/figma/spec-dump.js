// Read-only layout and token dump of Figma nodes, for building a component in
// code from exact values instead of from a screenshot. Run it with the Figma
// connector's use_figma tool on file SUjVLIdLVkZthMguGrGMBL. It changes nothing.
//
// Edit TARGETS: [node id, variant indexes or null]. For a component set, the
// indexes pick which variants to dump (the first output line lists them all).
//
// One line per layer, indented by depth:
//   TYPE "name" WxH  H|V gap=<token or px> pad=top,right,bottom,left main= cross=
//   sz=<horizontal><vertical> (F fill, H hug, X fixed)  fill= stroke= w= r= fx= clip
// Numbers bound to a variable print the variable's last name part (gap=300 is
// --sds-size-space-300); colours print the variable path (Background/Default/Default
// is --sds-color-background-default-default). Instances are not opened: the line
// names the main component, its variant and its text and boolean properties.
const TARGETS = [["5048:8296", null]];
const MAX_DEPTH = 6;

const page = await figma.getNodeByIdAsync("5009:110");
await figma.setCurrentPageAsync(page);
const vcache = {};
async function vname(alias) {
  if (!alias || !alias.id) return null;
  if (!(alias.id in vcache)) {
    const v = await figma.variables.getVariableByIdAsync(alias.id);
    vcache[alias.id] = v ? v.name : "?";
  }
  return vcache[alias.id];
}
const hex = (c) =>
  "#" + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
async function paint(arr) {
  if (!arr || arr === figma.mixed || !arr.length) return "";
  const out = [];
  for (const p of arr) {
    if (p.visible === false) continue;
    if (p.type !== "SOLID") {
      out.push(p.type);
      continue;
    }
    const a = p.boundVariables && p.boundVariables.color;
    const n = a ? await vname(a) : null;
    out.push((n || hex(p.color)) + (p.opacity !== undefined && p.opacity < 1 ? "@" + p.opacity.toFixed(2) : ""));
  }
  return out.join("+");
}
async function num(node, prop) {
  const bv = node.boundVariables && node.boundVariables[prop];
  const v = node[prop];
  if (bv) {
    const n = await vname(bv);
    return n ? n.split("/").pop() : v;
  }
  return typeof v === "number" ? Math.round(v * 10) / 10 : v;
}
const lines = [];
async function dump(n, d) {
  const ind = "  ".repeat(d);
  if (n.visible === false) {
    lines.push(`${ind}(hidden) ${n.type} "${n.name}"`);
    return;
  }
  let s = `${ind}${n.type} "${n.name}" ${Math.round(n.width)}x${Math.round(n.height)}`;
  if ("layoutMode" in n && n.layoutMode !== "NONE") {
    s += ` ${n.layoutMode[0]} gap=${await num(n, "itemSpacing")} pad=${await num(n, "paddingTop")},${await num(n, "paddingRight")},${await num(n, "paddingBottom")},${await num(n, "paddingLeft")} main=${n.primaryAxisAlignItems} cross=${n.counterAxisAlignItems}${n.layoutWrap === "WRAP" ? " wrap" : ""}`;
  }
  if ("layoutSizingHorizontal" in n) s += ` sz=${n.layoutSizingHorizontal[0]}${n.layoutSizingVertical[0]}`.replace(/F(?=IXED)/g, "X");
  if ("layoutPositioning" in n && n.layoutPositioning === "ABSOLUTE") s += ` abs(${Math.round(n.x)},${Math.round(n.y)})`;
  if ("fills" in n) {
    const f = await paint(n.fills);
    if (f) s += ` fill=${f}`;
  }
  if ("strokes" in n && n.strokes.length) {
    s += ` stroke=${await paint(n.strokes)} w=${n.strokeWeight === figma.mixed ? `${n.strokeTopWeight},${n.strokeRightWeight},${n.strokeBottomWeight},${n.strokeLeftWeight}` : n.strokeWeight}${n.dashPattern && n.dashPattern.length ? " dash" : ""}`;
  }
  if ("cornerRadius" in n && n.cornerRadius !== 0) s += ` r=${n.cornerRadius === figma.mixed ? "mixed" : await num(n, "topLeftRadius")}`;
  if ("effects" in n && n.effects.length) s += ` fx=${n.effects.map((e) => e.type).join(",")}`;
  if ("opacity" in n && n.opacity < 1) s += ` op=${n.opacity.toFixed(2)}`;
  if ("clipsContent" in n && n.clipsContent) s += " clip";
  if (n.type === "TEXT") {
    let st = "";
    if (n.textStyleId && n.textStyleId !== figma.mixed) {
      const ts = await figma.getStyleByIdAsync(n.textStyleId);
      st = ts ? ts.name : "";
    }
    s += ` text="${n.characters.slice(0, 60).replace(/\n/g, "\\n")}" style=${st || (n.fontSize === figma.mixed ? "mixed" : n.fontSize + "/" + (n.fontName === figma.mixed ? "" : n.fontName.style))} align=${n.textAlignHorizontal}`;
  }
  if (n.type === "INSTANCE") {
    const mc = await n.getMainComponentAsync();
    const mn = mc ? (mc.parent && mc.parent.type === "COMPONENT_SET" ? mc.parent.name + "{" + mc.name + "}" : mc.name) : "?";
    const cp = n.componentProperties;
    const ps = [];
    for (const k of Object.keys(cp)) {
      if (cp[k].type === "TEXT" || cp[k].type === "BOOLEAN") ps.push(k.replace(/#.*$/, "") + "=" + String(cp[k].value).slice(0, 40));
    }
    lines.push(s + ` -> ${mn}${ps.length ? " [" + ps.join("; ") + "]" : ""}`);
    return;
  }
  lines.push(s);
  if ("children" in n && d < MAX_DEPTH) for (const c of n.children) await dump(c, d + 1);
}
for (const [id, idx] of TARGETS) {
  const n = await figma.getNodeByIdAsync(id);
  if (n.type === "COMPONENT_SET") {
    lines.push(`### SET ${n.name} ${id} variants: ${n.children.map((c, i) => i + ":" + c.name + " " + c.id).join(" | ")}`);
    for (const i of idx || [0]) if (n.children[i]) await dump(n.children[i], 0);
  } else {
    lines.push(`### ${n.name} ${id}`);
    await dump(n, 0);
  }
}
const out = lines.join("\n");
return out.length > 60000 ? out.slice(0, 60000) + "\n...TRUNCATED at 60000 of " + out.length : out;
