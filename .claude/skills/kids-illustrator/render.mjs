// Render an SVG to PNG previews so the illustrator can actually look at its work.
// Usage: node .claude/skills/kids-illustrator/render.mjs <file.svg> [outDir]
// Writes <name>.png (800px wide), <name>-grey.png (print check) and <name>-64.png (thumbnail check).
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { tmpdir } from "node:os";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node render.mjs <file.svg> [outDir]");
  process.exit(1);
}
const outDir = resolve(process.argv[3] ?? join(tmpdir(), "illustration-previews"));
mkdirSync(outDir, { recursive: true });

const svg = readFileSync(file, "utf8");
const name = basename(file, ".svg");
const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1]?.split(/[\s,]+/).map(Number);
if (!viewBox || viewBox.length !== 4) {
  console.error("SVG needs a viewBox attribute.");
  process.exit(1);
}
const ratio = viewBox[3] / viewBox[2];

const variants = [
  { suffix: "", width: 800, filter: "none" },
  { suffix: "-grey", width: 800, filter: "grayscale(1)" },
  { suffix: "-64", width: 64, filter: "none" },
];

let chromium;
try {
  // createRequire honours NODE_PATH / global installs, which a bare ESM import does not.
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("Playwright not found. Install it with: npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}
const browser = await chromium.launch();
const page = await browser.newPage();
for (const v of variants) {
  const height = Math.round(v.width * ratio);
  await page.setViewportSize({ width: v.width, height });
  await page.setContent(
    `<html><body style="margin:0;background:#f3f0ea">` +
      `<div style="width:${v.width}px;height:${height}px;filter:${v.filter}">` +
      svg.replace("<svg", `<svg width="${v.width}" height="${height}"`) +
      `</div></body></html>`
  );
  const out = join(outDir, `${name}${v.suffix}.png`);
  await page.screenshot({ path: out });
  console.log(out);
}
await browser.close();
