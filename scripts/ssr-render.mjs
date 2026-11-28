/**
 * Loads the SSR bundle built from src/entry-server.jsx and renders routes to
 * HTML for the prerender scripts. Any route that fails to render falls back
 * to an empty root, so a bad route never breaks the build.
 */
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const entry = join(root, "dist-ssr", "entry-server.js");

let renderFn = null;
if (existsSync(entry)) {
  ({ render: renderFn } = await import(pathToFileURL(entry).href));
} else {
  console.warn("[ssr] dist-ssr/entry-server.js missing; routes keep an empty root.");
}

export async function renderRoute(path) {
  if (!renderFn) return "";
  try {
    return await renderFn(path);
  } catch (err) {
    console.warn(`[ssr] ${path}: ${err?.message?.split("\n")[0] ?? err}`);
    return "";
  }
}

/** Puts rendered markup into the shell's empty root div. */
export function fillRoot(html, markup) {
  if (!markup) return html;
  return html.replace(
    /<div id="root"><\/div>/,
    `<div id="root" data-ssr>${markup}</div>`,
  );
}
