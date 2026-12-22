// Renders stories from a built Storybook in headless Chromium, saves one PNG
// per story and fails when a story throws or renders nothing.
//
// Needs the `playwright` package and its Chromium, which are not dependencies
// of this repo: run it in the Playwright Docker image (see AGENTS.md).
//
// Usage: node scripts/story-shots/shoot.cjs --dir dist/storybook --out /shots [--filter <story id prefixes>]
//
// --filter takes one or more story id prefixes separated by commas, for
// example `--filter molecules-stepper,templates-`. It is compared as plain
// text, never as a pattern.
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const dir = path.resolve(arg("dir", "dist/storybook"));
const out = path.resolve(arg("out", "story-shots"));
const prefixes = arg("filter", "").split(",").map((p) => p.trim()).filter(Boolean);
const wanted = (id) => prefixes.length === 0 || prefixes.some((p) => id.startsWith(p));
const width = Number(arg("width", "1280"));

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };

// The build is served to the browser by answering its requests from a fixed
// list of the files in the build folder, made once up front. A request can
// only ever name one of those files; nothing is opened by a path taken from
// the request, and no network server is started. Requests to other origins
// (the web fonts the preview links to) go out as usual.
const ORIGIN = "http://storybook.test";
const files = new Map();
const collect = (folder, prefix) => {
  for (const name of fs.readdirSync(folder)) {
    const full = path.join(folder, name);
    if (fs.statSync(full).isDirectory()) collect(full, `${prefix}${name}/`);
    else files.set(`${prefix}${name}`, full);
  }
};
collect(dir, "/");

(async () => {
  const index = JSON.parse(fs.readFileSync(path.join(dir, "index.json"), "utf8"));
  const stories = Object.values(index.entries).filter((e) => e.type === "story" && wanted(e.id));
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width, height: 800 } });
  await context.route(`${ORIGIN}/**`, (route) => {
    const file = files.get(new URL(route.request().url()).pathname);
    if (!file) return route.fulfill({ status: 404, body: "Not found" });
    return route.fulfill({ path: file, contentType: TYPES[path.extname(file)] || "application/octet-stream" });
  });
  const results = [];
  for (const story of stories) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 300));
    });
    await page.goto(`${ORIGIN}/iframe.html?id=${story.id}&viewMode=story`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const state = await page.evaluate(() => ({
      failed: document.body.classList.contains("sb-show-errordisplay") || document.body.classList.contains("sb-show-nopreview"),
      message: document.querySelector("#error-message")?.textContent?.slice(0, 300) ?? "",
      empty: !document.querySelector("#storybook-root")?.firstElementChild,
    }));
    await page.screenshot({ path: path.join(out, `${story.id}.png`), fullPage: true });
    await page.close();
    const ok = !state.failed && !state.empty && errors.length === 0;
    results.push({ id: story.id, title: story.title, name: story.name, ok, ...state, errors });
    console.log(`${ok ? "ok  " : "FAIL"} ${story.id}${ok ? "" : " " + (state.message || errors[0] || (state.empty ? "rendered nothing" : ""))}`);
  }
  await browser.close();
  fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(results, null, 1));
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length} of ${results.length} stories rendered without errors`);
  process.exit(failed.length ? 1 : 0);
})();
