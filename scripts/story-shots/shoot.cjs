// Renders stories from a built Storybook in headless Chromium, saves one PNG
// per story and fails when a story throws or renders nothing.
//
// Needs the `playwright` package and its Chromium, which are not dependencies
// of this repo: run it in the Playwright Docker image (see AGENTS.md).
//
// Usage: node scripts/story-shots/shoot.cjs --dir dist/storybook --out /shots [--filter <regex on story id>]
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const dir = path.resolve(arg("dir", "dist/storybook"));
const out = path.resolve(arg("out", "story-shots"));
const filter = new RegExp(arg("filter", "."));
const width = Number(arg("width", "1280"));

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  const file = path.join(dir, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const index = JSON.parse(fs.readFileSync(path.join(dir, "index.json"), "utf8"));
  const stories = Object.values(index.entries).filter((e) => e.type === "story" && filter.test(e.id));
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const results = [];
  for (const story of stories) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 300));
    });
    await page.goto(`${base}/iframe.html?id=${story.id}&viewMode=story`, { waitUntil: "networkidle" });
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
  server.close();
  fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(results, null, 1));
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length} of ${results.length} stories rendered without errors`);
  process.exit(failed.length ? 1 : 0);
})();
