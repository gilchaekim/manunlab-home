// 접근성 점검: out/ 정적 사이트를 띄운 뒤 axe-core(WCAG 2.1 AA)로 검사하고, 360px 화면에서 가로 넘침도 본다.
// 사용: npm run build && npm run a11y   (Playwright 크롬 필요)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");

const root = new URL("../out", import.meta.url).pathname;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain" };
const server = createServer(async (req, res) => {
  let p = join(root, decodeURIComponent(req.url.split("?")[0]));
  try {
    if ((await stat(p)).isDirectory()) p = join(p, "index.html");
    res.writeHead(200, { "content-type": types[extname(p)] ?? "application/octet-stream" });
    res.end(await readFile(p));
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}`;


const pages = ["/ko/", "/en/", "/ja/", "/es/", "/de/", "/pt-br/", "/id/", "/fr/", "/vi/", "/zh-tw/", "/ko/privacy/", "/de/privacy/", "/zh-tw/privacy/"];

const browser = await chromium.launch();
let failures = 0;
for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, colorScheme: scheme });
  const page = await ctx.newPage();
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axeSource });
    const { violations } = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (violations.length || overflow > 0) failures++;
    for (const v of violations) console.log(`✗ [${scheme}] ${path} ${v.id}: ${v.help} (${v.nodes.length}) → ${v.nodes.map((n) => `${n.target} ${n.any?.[0]?.message ?? ""}`).slice(0, 3).join(" | ")}`);
    if (overflow > 0) console.log(`✗ [${scheme}] ${path} horizontal overflow ${overflow}px at 360px`);
  }
  await ctx.close();
}
await browser.close();
server.close();
console.log(failures ? `${failures} page(s) with problems` : `✓ ${pages.length * 2} page checks passed`);
process.exit(failures ? 1 : 0);
