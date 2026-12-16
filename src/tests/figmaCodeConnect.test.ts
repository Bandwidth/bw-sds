/**
 * Guards the atomic-design rule in AGENTS.md: every component shown in the
 * Atoms, Molecules, Organisms and Templates sections of Storybook has a Figma
 * counterpart that is Code Connected.
 *
 * This runs offline. It can't ask Figma whether a node exists, so it checks
 * the repo side of the pairing: story -> Code Connect template -> placeholder
 * in figma.config.json -> source file and export. `npx figma connect publish
 * --dry-run` covers the Figma side.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(__dirname, "..", "..");
const LEVELS = ["atoms", "molecules", "organisms", "templates"] as const;

/**
 * Stories that don't have a Code Connect template yet. This list can only
 * shrink: a new story must ship with a template, and removing an entry is
 * required once the template lands (the last test enforces that).
 * Format: "<level>/<StoryFile>": reason.
 */
const KNOWN_GAPS: Record<string, string> = {
  "atoms/Image":
    "No Code Connect template. Confirm whether Figma has an Image component.",
  "atoms/Link":
    "No Code Connect template. Confirm whether Figma has a Link component.",
};

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const normalize = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

type Template = {
  file: string;
  url: string;
  source: string;
  component: string;
};

const config = JSON.parse(
  readFileSync(join(root, "figma.config.json"), "utf8"),
);
const placeholders: Record<string, string> =
  config.codeConnect.documentUrlSubstitutions ?? {};

const templates: Template[] = walk(join(root, "src/figma"))
  .filter((file) => file.endsWith(".figma.ts"))
  .map((file) => {
    const text = readFileSync(file, "utf8");
    const read = (key: string) =>
      text.match(new RegExp(`^// ${key}=(.+)$`, "m"))?.[1].trim() ?? "";
    return {
      file: relative(root, file),
      url: read("url"),
      source: read("source"),
      // Older templates omit the header; fall back to the file name.
      component: read("component") || basename(file).replace(".figma.ts", ""),
    };
  });

const stories = LEVELS.flatMap((level) =>
  readdirSync(join(root, "src/stories", level))
    .filter((name) => name.endsWith(".stories.tsx"))
    .map((name) => ({
      key: `${level}/${name.replace(".stories.tsx", "")}`,
      level,
      file: join(root, "src/stories", level, name),
    })),
);

/** Names a story file imports from the component aliases. */
const importedComponents = (file: string) => {
  const text = readFileSync(file, "utf8");
  const names = new Set<string>();
  for (const match of text.matchAll(
    /import\s*\{([^}]+)\}\s*from\s*"(?:primitives|compositions)"/g,
  )) {
    for (const part of match[1].split(",")) {
      const name = part
        .trim()
        .replace(/^type\s+/, "")
        .split(/\s+as\s+/)[0];
      if (name && /^[A-Z]/.test(name)) names.add(name);
    }
  }
  return names;
};

const connected = new Set(templates.map((t) => normalize(t.component)));

/** A story is covered when its title or a component it renders is mapped. */
const isCovered = (story: (typeof stories)[number]) => {
  const leaf = normalize(basename(story.file).replace(".stories.tsx", ""));
  if (connected.has(leaf)) return true;
  return [...importedComponents(story.file)].some((name) =>
    connected.has(normalize(name)),
  );
};

describe("Code Connect templates", () => {
  it.each(templates.map((t) => [t.file, t] as const))(
    "%s has a url header",
    (_file, t) => {
      expect(t.url, "missing // url=").not.toBe("");
    },
  );

  it.each(templates.map((t) => [t.file, t] as const))(
    "%s url placeholder is defined in figma.config.json",
    (_file, t) => {
      const placeholder = t.url.match(/^<(.+)>$/)?.[1];
      if (!placeholder)
        return expect(t.url).toMatch(/^https:\/\/(www\.)?figma\.com\//);
      expect(
        placeholders,
        `${t.url} is not in documentUrlSubstitutions`,
      ).toHaveProperty(t.url);
      expect(placeholders[t.url]).toMatch(/node-id=\d+[-:]\d+/);
    },
  );

  it("does not map two templates to the same Figma node", () => {
    const byNode = new Map<string, string[]>();
    for (const t of templates) {
      const url = placeholders[t.url] ?? t.url;
      const node = url.match(/node-id=([\d:-]+)/)?.[1]?.replace(":", "-");
      if (node) byNode.set(node, [...(byNode.get(node) ?? []), t.file]);
    }
    const dupes = [...byNode].filter(([, files]) => files.length > 1);
    expect(dupes).toEqual([]);
  });

  it.each(
    templates
      .filter((t) => t.source.includes("/blob/main/"))
      .map((t) => [t.file, t] as const),
  )("%s source file exists and exports its component", (_file, t) => {
    const path = join(root, t.source.split("/blob/main/")[1]);
    expect(existsSync(path), `${path} does not exist`).toBe(true);
    const text = readFileSync(path, "utf8");
    const exported = new RegExp(
      `export\\s+(?:default\\s+)?(?:function|const|class)\\s+${t.component}\\b|export\\s*\\{[^}]*\\b${t.component}\\b`,
    );
    // Some sources re-export from a sibling file; accept an export-all.
    expect(
      exported.test(text) || /export \* from/.test(text),
      `${t.component} is not exported from ${t.source}`,
    ).toBe(true);
  });
});

describe("Atomic levels have Figma counterparts", () => {
  it("finds stories for every level", () => {
    for (const level of LEVELS) {
      expect(
        stories.some((s) => s.level === level),
        level,
      ).toBe(true);
    }
  });

  it.each(stories.map((s) => [s.key, s] as const))(
    "%s is Code Connected",
    (key, story) => {
      if (key in KNOWN_GAPS) return;
      expect(
        isCovered(story),
        `${key} has no Code Connect template. Add src/figma/<area>/<Name>.figma.ts ` +
          `with a placeholder in figma.config.json (see AGENTS.md).`,
      ).toBe(true);
    },
  );

  it("KNOWN_GAPS has no stale entries", () => {
    const stale = Object.keys(KNOWN_GAPS).filter((key) => {
      const story = stories.find((s) => s.key === key);
      return !story || isCovered(story);
    });
    expect(stale, "remove these from KNOWN_GAPS").toEqual([]);
  });
});
