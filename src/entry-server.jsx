import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { LazyMotion, domAnimation } from "framer-motion";
import App from "./App.jsx";

/**
 * Build-time render of one route to HTML, so crawlers that don't run
 * JavaScript (AI answer engines, link previews) see the real page text.
 * The browser still mounts the normal client app over it.
 */
export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={url}>
      <LazyMotion features={domAnimation}>
        <App />
      </LazyMotion>
    </StaticRouter>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}
