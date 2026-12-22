// Runs a Code Connect template file the way Figma does, against a stand-in for
// the Figma API, and returns the snippet it gives for one set of property
// values. Nothing here talks to Figma.
//
// It exists so that the Alloy files can be checked without publishing: the
// React file and the generated Alloy file are both run for every combination
// of a component's properties (from src/figma/inventory.json), the React
// snippet is put through the codemod, and the two results must be the same.
//
// Text the designer types comes back as [[Property]]; a nested instance or a
// slot comes back as <Nested name="…" />. Properties of nested instances are
// not in the inventory, so a nested instance answers every read with its first
// or fullest value; that part of a template is run, not checked value by value.
import { createRequire } from "node:module";
import { join } from "node:path";
import ts from "typescript";
import { repoRoot } from "../lib/rules.mjs";

// The React helpers (renderProp and the others) are the CLI's own, so the
// stand-in writes props exactly as Figma would. The package does not export
// the file, so it is loaded by path.
const require = createRequire(import.meta.url);
const { getParsedTemplateHelpersString } = require(
  join(
    repoRoot,
    "node_modules/@figma/code-connect/dist/react/parser_template_helpers.js",
  ),
);

const SECTION = new Set(["CODE", "INSTANCE", "SLOT", "ERROR"]);
const isSections = (value) =>
  Array.isArray(value) && value.every((item) => item && SECTION.has(item.type));
const nested = (name) => [{ type: "INSTANCE", name }];

// figma.code: text and sections in, sections out.
const code = (strings, ...values) => {
  const out = [];
  const push = (value) => {
    if (value === undefined || value === null || value === false) return;
    if (Array.isArray(value)) value.forEach(push);
    else if (value && SECTION.has(value.type)) out.push(value);
    else out.push({ type: "CODE", code: String(value) });
  };
  strings.forEach((text, index) => {
    push(text);
    if (index < values.length) push(values[index]);
  });
  return out;
};

/** The sections of a snippet as text. */
export const textOf = (sections) =>
  (isSections(sections) ? sections : code`${sections}`)
    .map((section) =>
      section.type === "CODE"
        ? section.code
        : `<Nested name=${JSON.stringify(section.name)} />`,
    )
    .join("");

// A nested instance: every read is answered, with the first value on offer.
const nestedInstance = (name) => ({
  type: "INSTANCE",
  name,
  getString: (prop) => `[[${name}.${prop}]]`,
  getBoolean: (prop, mapping) => (mapping ? mapping.true : true),
  getEnum: (prop, mapping) =>
    Object.values(mapping).find((value) => value !== undefined),
  getPropertyValue: () => true,
  getInstanceSwap: (prop) => nestedInstance(`${name}.${prop}`),
  getSlot: (prop) => nested(`${name}.${prop}`),
  findInstance: (layer) => nestedInstance(layer),
  findText: (layer) => ({
    type: "TEXT",
    name: layer,
    textContent: `[[${layer}]]`,
  }),
  findConnectedInstance: (id) => nestedInstance(id),
  findConnectedInstances: () => [nestedInstance(`${name}.connected`)],
  findLayers: () => [
    { type: "TEXT", name: "text", textContent: `[[${name}.text]]` },
    nestedInstance(`${name}.layer`),
  ],
  hasCodeConnect: () => true,
  codeConnectId: () => name,
  executeTemplate: () => ({
    example: nested(name),
    metadata: {
      nestable: true,
      props: new Proxy({}, { get: (_, key) => `[[${name}.${String(key)}]]` }),
    },
  }),
});

// The selected instance: its own properties come from `values`.
const selectedInstance = (values) => {
  const has = (prop) => Object.hasOwn(values, prop);
  const read = (prop) => {
    if (!has(prop))
      throw new Error(`reads "${prop}", which the component does not have`);
    return values[prop];
  };
  return {
    ...nestedInstance("instance"),
    getString: (prop) => (read(prop), `[[${prop}]]`),
    getBoolean: (prop, mapping) => {
      const value = read(prop) === true || read(prop) === "true";
      return mapping ? mapping[String(value)] : value;
    },
    getEnum: (prop, mapping) => mapping[String(read(prop))],
    getPropertyValue: (prop) => read(prop),
    getInstanceSwap: (prop) => (read(prop), nestedInstance(prop)),
    getSlot: (prop) => (read(prop), nested(prop)),
  };
};

const helpers = (figma) =>
  new Function(
    "figma",
    `${getParsedTemplateHelpersString()}
     return { renderProp: _fcc_renderReactProp, renderChildren: _fcc_renderReactChildren,
       jsxElement: _fcc_jsxElement, function: _fcc_function, identifier: _fcc_identifier,
       object: _fcc_object, templateString: _fcc_templateString,
       reactComponent: _fcc_reactComponent, array: _fcc_array,
       stringifyObject: _fcc_stringifyObject };`,
  )(figma);

const compiled = new Map();
const compile = (text) => {
  if (!compiled.has(text)) {
    const { outputText } = ts.transpileModule(text, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2021,
      },
    });
    compiled.set(text, new Function("require", "exports", outputText));
  }
  return compiled.get(text);
};

/**
 * Runs one template file for one set of property values.
 * @param {string} text the .figma.ts file
 * @param {Record<string, string | boolean>} values property name to value
 * @returns {{ id: string, imports: string[], example: string }}
 */
export const render = (text, values) => {
  const figma = {
    code,
    tsx: code,
    selectedInstance: selectedInstance(values),
    currentLayer: selectedInstance(values),
    properties: {
      children: (layers) => layers.flatMap((layer) => nested(layer)),
    },
  };
  figma.helpers = { react: helpers(figma) };
  const exports = {};
  compile(text)((name) => {
    if (name === "figma") return { __esModule: true, default: figma };
    throw new Error(`a template may only import "figma", not "${name}"`);
  }, exports);
  const result = exports.default ?? {};
  return {
    id: result.id,
    imports: [...(result.imports ?? [])],
    example: textOf(result.example ?? []),
  };
};

/**
 * Every combination of a component's own properties, from its inventory
 * entry. Text, instance swaps and slots have one stand-in value each.
 */
export const combinations = (props, limit = 5000) => {
  const axes = props.map((prop) => ({
    name: prop.name,
    options:
      prop.type === "VARIANT"
        ? prop.options
        : prop.type === "BOOLEAN"
          ? [true, false]
          : [prop.default ?? ""],
  }));
  const total = axes.reduce((n, axis) => n * axis.options.length, 1);
  const pick = (index) => {
    const values = {};
    let rest = index;
    for (const axis of axes) {
      values[axis.name] = axis.options[rest % axis.options.length];
      rest = Math.floor(rest / axis.options.length);
    }
    return values;
  };
  if (total <= limit)
    return Array.from({ length: total }, (_, index) => pick(index));
  // Too many to run all: every value of every property against the defaults,
  // then an even spread over the rest.
  const out = [];
  const step = Math.max(1, Math.floor(total / limit));
  for (let index = 0; index < total; index += step) out.push(pick(index));
  return out;
};
