/**
 * Build-time render: scripts/prerender.mjs loads this bundle and writes the
 * HTML of each page into dist/, so crawlers and link previews see the full
 * content without running JavaScript. main.tsx then hydrates that markup.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { homeStructuredData } from "./seo/structuredData";
import { SITE_BASE, SITE_URL } from "./shared/config/site";

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={SITE_BASE}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { homeStructuredData, SITE_URL };
