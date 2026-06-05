import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const distDir = "dist";
const indexPath = join(distDir, "index.html");

let html = await readFile(indexPath, "utf8");

const cssMatch = html.match(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/);
if (cssMatch) {
  const css = await readFile(join(distDir, cssMatch[1]), "utf8");
  html = html.replace(cssMatch[0], () => `<style>${css}</style>`);
}

const jsMatch = html.match(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/);
if (jsMatch) {
  const js = await readFile(join(distDir, jsMatch[1]), "utf8");
  html = html.replace(jsMatch[0], () => `<script type="module">${js}</script>`);
}

await writeFile(indexPath, html, "utf8");
