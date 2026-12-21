// Builds the static site into dist-static/ and prerenders the page into its
// index.html, so visitors and crawlers get real HTML before the script loads.
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build, createServer } from "vite";

const configFile = "vite.static.config.ts";
const marker = "<!--app-->";

await build({ configFile });

const server = await createServer({
  configFile,
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
let markup;
try {
  const { default: Page } = await server.ssrLoadModule("/../app/page.tsx");
  markup = renderToString(createElement(Page));
} finally {
  await server.close();
}

const file = new URL("../dist-static/index.html", import.meta.url);
const html = await readFile(file, "utf8");
if (!html.includes(marker)) throw new Error(`${marker} is missing from the built index.html`);
await writeFile(file, html.replace(marker, () => markup));
console.log(`Prerendered ${markup.length} characters into dist-static/index.html`);
