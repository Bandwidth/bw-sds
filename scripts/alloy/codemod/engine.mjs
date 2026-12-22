// The bw-sds to Alloy codemod: one file in, the converted text and a by-hand
// list out. It knows only what src/alloy/alloy-map.json says, read through
// ../lib/rules.mjs; the structural rewrites live in ./transforms.
//
// Parsing is done with the TypeScript compiler, which the repo already has, so
// formatting outside the changed spots is left exactly as it was.
import ts from "typescript";
import {
  REASONS,
  fixedProp,
  linePlan,
  rowPlan,
  trapIndex,
  trapNote,
} from "../lib/rules.mjs";

/**
 * Thrown when an element cannot be rewritten: by a transform that meets code
 * it does not cover, or by the engine when a trap of the map is in the way.
 * Nothing of the element is changed then, and it is listed with `reason`.
 */
export class Bail extends Error {
  constructor(howTo, reason = "not mechanical") {
    super(howTo);
    this.howTo = howTo;
    this.reason = reason;
    // Set by the engine: the prop the how-to is about, and the exports inside
    // the element that are left alone with it.
    this.prop = "";
    this.parts = [];
  }
}

const scriptKind = (fileName) =>
  /\.tsx$/.test(fileName)
    ? ts.ScriptKind.TSX
    : /\.jsx?$/.test(fileName)
      ? ts.ScriptKind.JSX
      : ts.ScriptKind.TS;

// A program of one file: enough for the checker to tell which import a name
// refers to, without reading any other file.
const parse = (fileName, text) => {
  const sourceFile = ts.createSourceFile(
    fileName,
    text,
    ts.ScriptTarget.Latest,
    true,
    scriptKind(fileName),
  );
  const host = {
    getSourceFile: (name) => (name === fileName ? sourceFile : undefined),
    getDefaultLibFileName: () => "lib.d.ts",
    writeFile: () => {},
    getCurrentDirectory: () => "/",
    getCanonicalFileName: (name) => name,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => "\n",
    fileExists: (name) => name === fileName,
    readFile: () => undefined,
  };
  const program = ts.createProgram(
    [fileName],
    {
      noResolve: true,
      noLib: true,
      allowJs: true,
      jsx: ts.JsxEmit.Preserve,
      target: ts.ScriptTarget.Latest,
      types: [],
    },
    host,
  );
  return { sourceFile, checker: program.getTypeChecker() };
};

const isElement = (node) =>
  ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node);
const openingOf = (element) =>
  ts.isJsxElement(element) ? element.openingElement : element;

/** Children that are not whitespace between tags. */
export const meaningfulChildren = (element) =>
  ts.isJsxElement(element)
    ? element.children.filter(
        (child) =>
          !(ts.isJsxText(child) && child.containsOnlyTriviaWhiteSpaces),
      )
    : [];

/** The text of an element whose only child is plain text, or null. */
export const plainText = (element) => {
  const children = meaningfulChildren(element);
  if (children.length !== 1) return null;
  const [child] = children;
  if (ts.isJsxText(child)) return child.text.replace(/\s+/g, " ").trim();
  if (
    ts.isJsxExpression(child) &&
    child.expression &&
    (ts.isStringLiteral(child.expression) ||
      ts.isNoSubstitutionTemplateLiteral(child.expression))
  ) {
    return child.expression.text;
  }
  return null;
};

/** The value of an attribute when it is written as a literal, else null. */
export const literalOf = (attribute) => {
  const init = attribute.initializer;
  if (!init) return "true";
  if (ts.isStringLiteral(init)) return init.text;
  if (ts.isJsxExpression(init) && init.expression) {
    const expression = init.expression;
    if (expression.kind === ts.SyntaxKind.TrueKeyword) return "true";
    if (expression.kind === ts.SyntaxKind.FalseKeyword) return "false";
    if (
      ts.isStringLiteral(expression) ||
      ts.isNoSubstitutionTemplateLiteral(expression) ||
      ts.isNumericLiteral(expression)
    ) {
      return expression.text;
    }
  }
  return null;
};

/** `name="text"`, or `name={"text"}` when the text cannot sit in quotes. */
export const stringAttribute = (name, value) =>
  /["{}<>\\\n]/.test(value)
    ? `${name}={${JSON.stringify(value)}}`
    : `${name}="${value}"`;

const propName = (attribute) => attribute.name.getText();
// `onPress={() => save()}` or `onPress={function () {}}`: a handler written in
// place that takes no argument.
const takesNoArgument = (attribute) => {
  const value = attribute.initializer;
  if (!value || !ts.isJsxExpression(value) || !value.expression) return false;
  const handler = value.expression;
  return (
    (ts.isArrowFunction(handler) || ts.isFunctionExpression(handler)) &&
    handler.parameters.length === 0
  );
};

// Identifiers that only name a property or an attribute never clash with an
// import, so they are not counted as names the file has taken.
const isPropertyName = (node) => {
  const parent = node.parent;
  return (
    (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
    (ts.isJsxAttribute(parent) && parent.name === node) ||
    (ts.isPropertyAssignment(parent) && parent.name === node) ||
    (ts.isPropertySignature(parent) && parent.name === node) ||
    (ts.isPropertyDeclaration(parent) && parent.name === node) ||
    (ts.isMethodDeclaration(parent) && parent.name === node) ||
    (ts.isMethodSignature(parent) && parent.name === node) ||
    (ts.isQualifiedName(parent) && parent.right === node) ||
    (ts.isImportSpecifier(parent) && parent.propertyName === node) ||
    (ts.isBindingElement(parent) && parent.propertyName === node) ||
    Boolean(ts.isJsxNamespacedName?.(parent))
  );
};

/**
 * Converts one file.
 * @returns {{
 *   output: string, changed: boolean,
 *   stats: Record<string, number>,
 *   byHand: {line: number, component: string, prop: string, reason: string, note: string}[],
 *   checks: {line: number, component: string, prop: string, why: string, note: string}[],
 *   stays: Record<string, {reason: string, uses: number}>,
 *   unknown: string[],
 * }}
 */
export const convert = (text, fileName, map, options = {}) => {
  const { applyGuesses = false, transforms = {} } = options;
  const traps = trapIndex(map);
  const planOptions = { applyGuesses, transforms, traps };
  // Where bw-sds exports its icon components from: the map says.
  const iconModule = map.icons.bwsds_module;
  if (!iconModule) throw new Error("The map has no icons.bwsds_module");
  const { sourceFile, checker } = parse(fileName, text);

  const stats = {
    elements: 0,
    textStyles: 0,
    icons: 0,
    transformed: 0,
    parts: 0,
    fixedProps: 0,
    propsRenamed: 0,
    valuesMapped: 0,
    childrenToProp: 0,
    valueReferences: 0,
    onGuess: 0,
  };
  const byHand = [];
  const checks = [];
  const stays = {};
  const unknown = [];
  let edits = [];

  const lineOf = (node) =>
    sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line +
    1;
  const hand = (node, component, prop, reason, note = "") =>
    byHand.push({
      line: lineOf(node),
      component,
      prop: prop ?? "",
      reason,
      note: note || REASONS[reason] || "",
    });
  const check = (node, component, prop, why, note) =>
    checks.push({ line: lineOf(node), component, prop: prop ?? "", why, note });
  const edit = (start, end, replacement) =>
    edits.push({ start, end, text: replacement, order: edits.length });

  // ---- Alloy names ---------------------------------------------------------
  // A tag is written as a marker first and gets its real name at the end, when
  // it is known which bw-sds imports are gone and which names are free.
  const wanted = [];
  const alloyName = (module, exported) => {
    let index = wanted.findIndex(
      (item) => item.module === module && item.exported === exported,
    );
    if (index === -1) index = wanted.push({ module, exported }) - 1;
    return `\u0000${index}\u0000`;
  };
  const alloyOf = (row) => alloyName(row.alloy.import, row.alloy.export);
  // The tag for a bw-sds export. A component trap of the map names the Alloy
  // export that must never be written for it.
  const tagFor = (component, row, exported = row.alloy.export) => {
    const trap = traps.components.get(component);
    if (trap && trap.alloy_same_name === exported) {
      throw new Bail(trapNote(trap), "name trap");
    }
    return alloyName(row.alloy.import, exported);
  };

  // ---- Imports the map knows -----------------------------------------------
  const modules = new Set(
    Object.values(map.exports).map((row) => row.bwsds.import),
  );
  modules.add(iconModule);
  // Props on an icon element follow the row of the component the icons wrap.
  const iconRow = Object.values(map.exports).find(
    (row) => row.alloy?.export === map.icons.alloy,
  ) ?? {
    props: [],
    alloy: { export: map.icons.alloy, import: map.icons.alloy_import },
  };

  const bindings = [];
  const bySymbol = new Map();
  for (const statement of sourceFile.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const module = statement.moduleSpecifier.text;
    if (!modules.has(module)) continue;
    const clause = statement.importClause;
    if (!clause || clause.isTypeOnly) continue;
    if (clause.name) {
      hand(
        statement,
        clause.name.text,
        "",
        "not in the map",
        "a default import",
      );
    }
    if (!clause.namedBindings) continue;
    if (ts.isNamespaceImport(clause.namedBindings)) {
      hand(
        statement,
        `* as ${clause.namedBindings.name.text}`,
        "",
        "used as a value",
        `everything from "${module}" is imported under one name; uses of it are not converted`,
      );
      continue;
    }
    for (const specifier of clause.namedBindings.elements) {
      if (specifier.isTypeOnly) continue;
      const imported = (specifier.propertyName ?? specifier.name).text;
      const row = map.exports[imported];
      const binding = {
        imported,
        local: specifier.name.text,
        module,
        statement,
        specifier,
        refs: [],
      };
      if (module === iconModule && imported in map.icons.names) {
        binding.icon = map.icons.names[imported];
      } else if (row && row.bwsds.import === module) {
        binding.row = row;
        binding.plan = rowPlan(row, planOptions);
      } else {
        if (!unknown.includes(imported)) unknown.push(imported);
        continue;
      }
      const symbol = checker.getSymbolAtLocation(specifier.name);
      if (!symbol) continue;
      bindings.push(binding);
      bySymbol.set(symbol, binding);
    }
  }

  // ---- Every use of those imports ------------------------------------------
  const bindingAt = (identifier) => {
    const parent = identifier.parent;
    const symbol = ts.isShorthandPropertyAssignment(parent)
      ? checker.getShorthandAssignmentValueSymbol(parent)
      : checker.getSymbolAtLocation(identifier);
    return symbol ? bySymbol.get(symbol) : undefined;
  };
  const elements = [];
  const visit = (node) => {
    if (ts.isIdentifier(node) && !ts.isImportSpecifier(node.parent)) {
      const binding = isPropertyName(node) ? undefined : bindingAt(node);
      if (binding) {
        const parent = node.parent;
        const isOpening =
          (ts.isJsxOpeningElement(parent) ||
            ts.isJsxSelfClosingElement(parent)) &&
          parent.tagName === node;
        const isClosing =
          ts.isJsxClosingElement(parent) && parent.tagName === node;
        binding.refs.push({ node, tag: isOpening || isClosing });
        if (isOpening) {
          const element = ts.isJsxOpeningElement(parent)
            ? parent.parent
            : parent;
          elements.push({ element, binding });
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  const bindingOfElement = new Map(
    elements.map(({ element, binding }) => [element, binding]),
  );

  // ---- What has been dealt with --------------------------------------------
  const doneNodes = new Set();
  const consumedElements = new Set();
  const consumedRanges = [];
  const inConsumedRange = (node) =>
    consumedRanges.some(
      ([start, end]) => node.getStart(sourceFile) >= start && node.end <= end,
    );
  const markTag = (element) => {
    doneNodes.add(openingOf(element).tagName);
    if (ts.isJsxElement(element)) doneNodes.add(element.closingElement.tagName);
  };
  const consume = (element) => {
    consumedElements.add(element);
    markTag(element);
  };
  const consumeRange = (start, end) => consumedRanges.push([start, end]);

  // An element that could not be rewritten keeps its parts as they are: a
  // bw-sds Tabs that stays must not end up holding Alloy tabs. The parts are
  // covered by the element's own entry on the by-hand list.
  const leftAlone = [];
  const leaveAlone = (element, names) =>
    leftAlone.push({
      start: element.getStart(sourceFile),
      end: element.end,
      names: new Set(names),
    });
  const isLeftAlone = (element, name) =>
    leftAlone.some(
      (range) =>
        range.names.has(name) &&
        element.getStart(sourceFile) > range.start &&
        element.end <= range.end,
    );

  // Nothing an attempt started is kept when it gives up.
  const snapshot = () => ({
    edits: edits.length,
    byHand: byHand.length,
    checks: checks.length,
    ranges: consumedRanges.length,
    done: new Set(doneNodes),
    consumed: new Set(consumedElements),
    stats: { ...stats },
  });
  const rollback = (mark) => {
    edits = edits.slice(0, mark.edits);
    byHand.length = mark.byHand;
    checks.length = mark.checks;
    consumedRanges.length = mark.ranges;
    for (const node of doneNodes)
      if (!mark.done.has(node)) doneNodes.delete(node);
    for (const node of consumedElements) {
      if (!mark.consumed.has(node)) consumedElements.delete(node);
    }
    Object.assign(stats, mark.stats);
  };
  // Runs one rewrite of an element; when it gives up, the element is listed
  // once and it and its parts are left as they were.
  const attempt = (element, component, parts, note, run) => {
    const mark = snapshot();
    try {
      run();
      return true;
    } catch (error) {
      if (!(error instanceof Bail)) throw error;
      rollback(mark);
      leaveAlone(element, [...parts, ...error.parts]);
      hand(element, component, error.prop, error.reason, error.howTo || note);
      return false;
    }
  };

  // ---- One element by the prop lines of its row ----------------------------
  // `tag` is the Alloy name to write; `skip` names attributes a transform has
  // already dealt with; `extra` are attributes to add; `keepChildren` stops
  // the children line from being applied (a transform handles the children);
  // `dropChildren` closes the element where its children were (a transform
  // has moved them into `extra`).
  const convertElement = (element, binding, settings = {}) => {
    const row = settings.row ?? binding.row;
    const component = settings.component ?? binding.imported;
    const tag = settings.tag ?? tagFor(component, row);
    const skip = settings.skip ?? new Set();
    const extra = [...(settings.extra ?? [])];
    const opening = openingOf(element);
    const lines = new Map(row.props.map((line) => [line.bwsds, line]));
    const finalNames = new Map();
    const planned = [];
    const selfClose = Boolean(settings.dropChildren);

    for (const attribute of opening.attributes.properties) {
      if (ts.isJsxSpreadAttribute(attribute)) {
        hand(attribute, component, "{...}", "spread props");
        continue;
      }
      const name = propName(attribute);
      if (skip.has(name)) continue;
      if (name === "key" || name === "ref") continue;
      const line = lines.get(name);
      if (!line) {
        // aria-* and data-* are for the DOM, not for the component: the map
        // has no line for them, and whether they arrive depends on Alloy's
        // component passing them on.
        hand(
          attribute,
          component,
          name,
          /^(aria|data)-/.test(name) ? "attribute" : "not in the map",
        );
        finalNames.set(name, (finalNames.get(name) ?? 0) + 1);
        continue;
      }
      const plan = linePlan(row, line, planOptions);
      if (plan.kind === "keep") {
        finalNames.set(name, (finalNames.get(name) ?? 0) + 1);
        continue;
      }
      if (plan.kind === "hand") {
        if (plan.refuse) {
          // A trapped name that Alloy has too: the element is not switched.
          const refused = new Bail(plan.note, plan.reason);
          refused.prop = name;
          throw refused;
        }
        hand(attribute, component, name, plan.reason, plan.note || line.note);
        finalNames.set(name, (finalNames.get(name) ?? 0) + 1);
        continue;
      }
      if (plan.handler && !takesNoArgument(attribute)) {
        // Renamed only where the handler is written in place and takes no
        // argument: anything else may read the event, which differs.
        hand(attribute, component, name, "handler argument", plan.handler);
        finalNames.set(name, (finalNames.get(name) ?? 0) + 1);
        continue;
      }
      let written = null;
      if (plan.values) {
        const value = literalOf(attribute);
        const mapped = value === null ? undefined : plan.values[value];
        const instruction =
          value === null ? undefined : plan.instructions[value];
        if (value === null) {
          hand(attribute, component, name, "value not literal", line.note);
        } else if (mapped === undefined) {
          hand(
            attribute,
            component,
            name,
            "value not mapped",
            instruction
              ? `"${value}": ${instruction.replace(/^\(|\)$/g, "")}`
              : `no Alloy value for "${value}"${line.note ? `. ${line.note}` : ""}`,
          );
        } else if (!/^[\w-]+$/.test(mapped)) {
          // Stricter than the map: only a plain word is written as a value.
          hand(
            attribute,
            component,
            name,
            "value not mapped",
            `"${value}": ${mapped}`,
          );
        } else {
          written =
            mapped === "true"
              ? plan.to
              : mapped === "false"
                ? `${plan.to}={false}`
                : `${plan.to}="${mapped}"`;
        }
        if (written === null) {
          finalNames.set(name, (finalNames.get(name) ?? 0) + 1);
          continue;
        }
      }
      planned.push({ attribute, name, line, plan, written });
      finalNames.set(plan.to, (finalNames.get(plan.to) ?? 0) + 1);
    }

    // Children follow their line like any prop. Moving them into a prop is a
    // change of shape, which the map leaves to a transform.
    const childrenLine = lines.get("children");
    if (
      meaningfulChildren(element).length &&
      childrenLine &&
      !settings.keepChildren &&
      !selfClose
    ) {
      const plan = linePlan(row, childrenLine, planOptions);
      if (plan.kind === "hand") {
        hand(
          element,
          component,
          "children",
          plan.reason,
          plan.note || childrenLine.note,
        );
      }
    }

    // Props the map sets on the Alloy side whatever the bw-sds props are.
    for (const [name, value] of Object.entries(row.alloy_fixed_props ?? {})) {
      const written = fixedProp(name, value);
      if (finalNames.has(name)) {
        hand(
          element,
          component,
          name,
          "fixed prop",
          `the switch needs \`${written}\`, and the element already sets \`${name}\``,
        );
        continue;
      }
      extra.push(written);
      stats.fixedProps += 1;
    }

    // Two props that would land on one Alloy prop are both left alone.
    for (const item of planned) {
      if (finalNames.get(item.plan.to) > 1) {
        hand(
          item.attribute,
          component,
          item.name,
          "several props to one",
          item.line.note,
        );
        continue;
      }
      if (item.written !== null) {
        edit(
          item.attribute.getStart(sourceFile),
          item.attribute.end,
          item.written,
        );
        stats.valuesMapped += 1;
        if (item.line.note) {
          check(
            item.attribute,
            component,
            item.name,
            "values mapped",
            item.line.note,
          );
        }
      } else {
        edit(
          item.attribute.name.getStart(sourceFile),
          item.attribute.name.end,
          item.plan.to,
        );
        // The map lets the rename through; a note written by hand on such a
        // line may still say that more than the name changes.
        if (item.line.note && !item.line.auto && !item.plan.onGuess) {
          check(
            item.attribute,
            component,
            item.name,
            "renamed, and the map has a note",
            item.line.note,
          );
        }
      }
      if (item.name !== item.plan.to) stats.propsRenamed += 1;
      if (item.plan.onGuess) {
        stats.onGuess += 1;
        check(
          item.attribute,
          component,
          item.name,
          "applied on a guess",
          item.line.note,
        );
      }
    }

    // Props Alloy requires and nothing above supplies.
    const supplied = new Set([
      ...finalNames.keys(),
      ...extra.map((written) => written.split(/[={ ]/)[0]),
    ]);
    const missing = (
      settings.required ??
      row.alloy_only?.required ??
      []
    ).filter((name) => !supplied.has(name));
    if (missing.length) {
      hand(
        element,
        component,
        missing.join(", "),
        "required in Alloy",
        `${row.alloy.export} requires ${missing.map((name) => `\`${name}\``).join(", ")}${row.note ? `. ${row.note}` : ""}`,
      );
    }

    // The tag, the added attributes and, when the children moved, the close.
    edit(opening.tagName.getStart(sourceFile), opening.tagName.end, tag);
    if (extra.length) {
      const at = opening.attributes.properties.length
        ? opening.attributes.end
        : (opening.typeArguments?.end ?? opening.tagName.end);
      edit(at, at, extra.map((written) => ` ${written}`).join(""));
    }
    if (ts.isJsxElement(element)) {
      if (selfClose) {
        edit(opening.end - 1, element.end, " />");
        consumeRange(opening.end, element.end);
      } else {
        edit(
          element.closingElement.tagName.getStart(sourceFile),
          element.closingElement.tagName.end,
          tag,
        );
      }
    }
    markTag(element);
  };

  // What a transform may use.
  const context = {
    ts,
    map,
    sourceFile,
    text,
    options: planOptions,
    stats,
    edit,
    insert: (position, written) => edit(position, position, written),
    hand,
    check,
    alloyName,
    alloyOf,
    tagFor,
    consume,
    consumeRange,
    convertElement,
    // Converts an element that belongs inside the one a transform is
    // rewriting, by the lines of its own row.
    part: (element, settings = {}) => {
      convertElement(element, bindingOfElement.get(element), settings);
      consume(element);
      stats.parts += 1;
    },
    // Takes an element's own tags away, with their line breaks, and keeps what
    // is inside it.
    unwrap: (element) => {
      const { openingElement, closingElement } = element;
      let end = openingElement.end;
      while (text[end] === " " || text[end] === "\t") end += 1;
      if (text[end] === "\n") {
        end += 1;
        while (text[end] === " " || text[end] === "\t") end += 1;
      }
      edit(openingElement.getStart(sourceFile), end, "");
      let start = closingElement.getStart(sourceFile);
      while (text[start - 1] === " " || text[start - 1] === "\t") start -= 1;
      if (text[start - 1] === "\n") start -= 1;
      edit(start, closingElement.end, "");
      consume(element);
    },
    exportOf: (node) =>
      isElement(node) ? bindingOfElement.get(node)?.imported : undefined,
    bindingOf: (node) =>
      isElement(node) ? bindingOfElement.get(node) : undefined,
    openingOf,
    attribute: (element, name) =>
      openingOf(element).attributes.properties.find(
        (attribute) =>
          ts.isJsxAttribute(attribute) && propName(attribute) === name,
      ),
    attributes: (element) => openingOf(element).attributes.properties,
    line: (row, name) => row.props.find((line) => line.bwsds === name),
  };

  // Whether an element sits inside an element of one of these bw-sds exports.
  const isInside = (element, names) => {
    for (let node = element.parent; node; node = node.parent) {
      if (
        isElement(node) &&
        names.includes(bindingOfElement.get(node)?.imported)
      )
        return true;
    }
    return false;
  };

  // ---- Walk the elements, outermost first ----------------------------------
  elements.sort(
    (a, b) => a.element.getStart(sourceFile) - b.element.getStart(sourceFile),
  );
  const partialSeen = new Set();
  for (const { element, binding } of elements) {
    if (consumedElements.has(element) || inConsumedRange(element)) continue;
    const component = binding.imported;
    if (isLeftAlone(element, component)) continue;

    if ("icon" in binding) {
      if (binding.icon === null) {
        hand(
          element,
          component,
          "",
          "no counterpart",
          "Alloy's icon set has no such icon",
        );
        continue;
      }
      if (meaningfulChildren(element).length) {
        hand(element, component, "children", "bwsds only");
        continue;
      }
      const done = attempt(element, component, [], "", () =>
        convertElement(element, binding, {
          row: iconRow,
          tag: alloyName(map.icons.alloy_import, map.icons.alloy),
          extra: [`${map.icons.alloy_prop}="${binding.icon}"`],
          required: [],
        }),
      );
      if (done) stats.icons += 1;
      continue;
    }

    const { plan, row } = binding;
    if (plan.kind === "stay") {
      stays[component] ??= { reason: plan.reason, uses: 0 };
      stays[component].uses += 1;
      continue;
    }
    if (plan.kind === "hand") {
      hand(element, component, "", plan.reason, plan.note || row.note);
      continue;
    }
    // The map's `only_inside`: the mapping holds only inside these bw-sds
    // parents, so an element anywhere else is left as it is.
    const parents = row.only_inside?.bwsds_parents ?? [];
    if (parents.length && !isInside(element, parents)) {
      hand(
        element,
        component,
        "",
        "only inside",
        `the map switches it only inside ${parents.map((name) => `\`${name}\``).join(" or ")}${row.only_inside.note ? `. ${row.only_inside.note}` : ""}`,
      );
      continue;
    }
    if (plan.kind === "transform") {
      const done = attempt(
        element,
        component,
        plan.transform.parts ?? [],
        row.note,
        () => plan.transform.element(context, element, binding),
      );
      if (done) stats.transformed += 1;
      continue;
    }
    // plan.kind === "switch"
    const done = attempt(element, component, [], row.note, () =>
      convertElement(element, binding),
    );
    if (!done) continue;
    if (row.text) stats.textStyles += 1;
    else stats.elements += 1;
    if (plan.onGuess) {
      stats.onGuess += 1;
      check(element, component, "", "applied on a guess", row.note);
    }
    if (row.match === "partial" && row.note && !partialSeen.has(component)) {
      partialSeen.add(component);
      check(element, component, "", "partial match", row.note);
    }
  }

  // ---- Uses that are not elements ------------------------------------------
  // `component: Button`, `typeof Button`, a component passed as a prop. A plain
  // switch renames the name; everything else is left, and all are listed.
  for (const binding of bindings) {
    for (const ref of binding.refs) {
      if (ref.tag || doneNodes.has(ref.node) || inConsumedRange(ref.node))
        continue;
      const { plan, row, imported } = binding;
      if (plan?.kind === "stay") continue;
      if (plan?.kind === "hand") {
        hand(ref.node, imported, "", plan.reason, plan.note || row.note);
        continue;
      }
      // A plain switch renames the name. Not when the switch also sets props
      // or holds only inside a parent: neither can be seen from a name.
      const plain =
        plan?.kind === "switch" &&
        !Object.keys(row.alloy_fixed_props ?? {}).length &&
        !row.only_inside &&
        !ts.isShorthandPropertyAssignment(ref.node.parent);
      if (plain) {
        edit(ref.node.getStart(sourceFile), ref.node.end, alloyOf(row));
        doneNodes.add(ref.node);
        stats.valueReferences += 1;
      }
      hand(
        ref.node,
        imported,
        "",
        "used as a value",
        plain
          ? "renamed here; props given to it elsewhere (story args, a wrapper) are not converted"
          : "left as it is: only elements are converted",
      );
    }
  }

  // ---- Imports -------------------------------------------------------------
  const remaining = (binding) =>
    binding.refs.filter(
      (ref) => !doneNodes.has(ref.node) && !inConsumedRange(ref.node),
    ).length;
  const gone = new Set(
    bindings.filter(
      (binding) => binding.refs.length && remaining(binding) === 0,
    ),
  );

  // Names already present in the file, apart from the imports that go.
  const taken = new Set();
  const existing = new Map(); // "module\0exported" -> local name already imported
  const collect = (node) => {
    if (ts.isIdentifier(node) && !isPropertyName(node)) {
      const binding = ts.isImportSpecifier(node.parent)
        ? bySymbol.get(checker.getSymbolAtLocation(node))
        : bindingAt(node);
      if (!binding || !gone.has(binding)) taken.add(node.text);
    }
    ts.forEachChild(node, collect);
  };
  collect(sourceFile);
  // A name asked for by a transform that then gave up is not imported.
  const written = new Set();
  for (const item of edits) {
    // eslint-disable-next-line no-control-regex
    for (const match of item.text.matchAll(/\u0000(\d+)\u0000/g)) {
      written.add(Number(match[1]));
    }
  }
  const alloyModules = new Set(
    wanted.filter((_, index) => written.has(index)).map((item) => item.module),
  );
  const alloyStatements = new Map();
  for (const statement of sourceFile.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const module = statement.moduleSpecifier.text;
    const named = statement.importClause?.namedBindings;
    if (!alloyModules.has(module) || statement.importClause.isTypeOnly)
      continue;
    if (!named || !ts.isNamedImports(named)) continue;
    alloyStatements.set(module, statement);
    for (const specifier of named.elements) {
      if (specifier.isTypeOnly) continue;
      existing.set(
        `${module}\u0000${(specifier.propertyName ?? specifier.name).text}`,
        specifier.name.text,
      );
    }
  }
  const toImport = new Map(); // module -> specifier texts
  const locals = wanted.map(({ module, exported }, index) => {
    if (!written.has(index)) return exported;
    const already = existing.get(`${module}\u0000${exported}`);
    if (already) return already;
    let local = exported;
    if (taken.has(local)) {
      local = `Alloy${exported}`;
      for (let n = 2; taken.has(local); n += 1) local = `Alloy${exported}${n}`;
    }
    taken.add(local);
    if (!toImport.has(module)) toImport.set(module, []);
    toImport
      .get(module)
      .push(local === exported ? exported : `${exported} as ${local}`);
    return local;
  });

  const quote = (() => {
    const first = sourceFile.statements.find(ts.isImportDeclaration);
    return first ? first.moduleSpecifier.getText(sourceFile)[0] : '"';
  })();
  const printNamed = (specifiers, like) =>
    like && like.includes("\n")
      ? `{\n${specifiers.map((specifier) => `  ${specifier},`).join("\n")}\n}`
      : `{ ${specifiers.join(", ")} }`;

  const newImports = [];
  for (const [module, specifiers] of toImport) {
    const statement = alloyStatements.get(module);
    if (statement) {
      const named = statement.importClause.namedBindings;
      edit(
        named.getStart(sourceFile),
        named.end,
        printNamed(
          [
            ...named.elements.map((s) => s.getText(sourceFile)),
            ...specifiers,
          ].sort(),
          named.getText(sourceFile),
        ),
      );
    } else {
      newImports.push(
        `import ${printNamed([...specifiers].sort())} from ${quote}${module}${quote};`,
      );
    }
  }
  let anchored = newImports.length === 0;
  const touched = new Map();
  for (const binding of gone) {
    if (!touched.has(binding.statement)) touched.set(binding.statement, []);
    touched.get(binding.statement).push(binding.specifier);
  }
  for (const statement of sourceFile.statements) {
    if (!touched.has(statement)) continue;
    const named = statement.importClause.namedBindings;
    const kept = named.elements.filter(
      (specifier) => !touched.get(statement).includes(specifier),
    );
    if (kept.length === 0 && statement.importClause.name) {
      // `import Default, { gone } from` keeps its default import.
      edit(statement.importClause.name.end, named.end, "");
      if (!anchored) {
        const start = statement.getStart(sourceFile);
        edit(start, start, `${newImports.join("\n")}\n`);
      }
    } else if (kept.length === 0) {
      const end =
        text[statement.end] === "\n" ? statement.end + 1 : statement.end;
      const start = statement.getStart(sourceFile);
      edit(start, end, anchored ? "" : `${newImports.join("\n")}\n`);
    } else {
      edit(
        named.getStart(sourceFile),
        named.end,
        printNamed(
          kept.map((specifier) => specifier.getText(sourceFile)),
          named.getText(sourceFile),
        ),
      );
      if (!anchored) {
        const start = statement.getStart(sourceFile);
        edit(start, start, `${newImports.join("\n")}\n`);
      }
    }
    anchored = true;
  }
  if (!anchored) {
    const imports = sourceFile.statements.filter(ts.isImportDeclaration);
    const last = imports[imports.length - 1];
    if (last) edit(last.end, last.end, `\n${newImports.join("\n")}`);
    else edit(0, 0, `${newImports.join("\n")}\n`);
  }

  // ---- Apply ---------------------------------------------------------------
  const ordered = [...edits].sort(
    (a, b) => a.start - b.start || a.end - b.end || a.order - b.order,
  );
  for (let i = 1; i < ordered.length; i += 1) {
    if (ordered[i].start < ordered[i - 1].end) {
      throw new Error(
        `${fileName}: two changes overlap at line ${sourceFile.getLineAndCharacterOfPosition(ordered[i].start).line + 1}`,
      );
    }
  }
  let output = "";
  let cursor = 0;
  for (const item of ordered) {
    output += text.slice(cursor, item.start) + item.text;
    cursor = item.end;
  }
  output += text.slice(cursor);
  // eslint-disable-next-line no-control-regex
  output = output.replace(
    /\u0000(\d+)\u0000/g,
    (_, index) => locals[Number(index)],
  );

  byHand.sort((a, b) => a.line - b.line);
  checks.sort((a, b) => a.line - b.line);
  return {
    output,
    changed: output !== text,
    stats,
    byHand,
    checks,
    stays,
    unknown,
  };
};
