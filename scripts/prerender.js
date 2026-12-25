// Writes the page's text into the built HTML so search engines and slow phones get it straight away.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const { render } = await import(pathToFileURL(resolve(".ssr/entry-server.js")).href);
const file = "dist/index.html";
const html = readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("Placeholder missing in dist/index.html");
writeFileSync(file, html.replace("<!--app-->", () => render()));
rmSync(".ssr", { recursive: true, force: true });
console.log("Prerendered", file);
