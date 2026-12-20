/**
 * Runs after `vite build` and `vite build --ssr`: renders each page to static
 * HTML so search engines and link previews get the full content, then writes
 * robots.txt and sitemap.xml. GitHub Pages serves 404.html for unknown paths.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, homeStructuredData, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
const template = await readFile(path.join(dist, "index.html"), "utf8");

// JSON inside <script> must not be able to close the tag early.
const jsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

function page({ html, head, title, description }) {
  let out = template.replace("<!--app-html-->", html).replace("<!--seo-head-->", head);
  if (title) out = out.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  if (description) out = out.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`);
  return out;
}

const home = `${SITE_URL}/`;
const homeHead = [
  `<link rel="canonical" href="${home}" />`,
  `<meta property="og:url" content="${home}" />`,
  `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
  `<meta name="twitter:image" content="${SITE_URL}/og-image.jpg" />`,
  `<script type="application/ld+json">${jsonLd(homeStructuredData())}</script>`,
].join("\n    ");

await writeFile(path.join(dist, "index.html"), page({ html: render("/"), head: homeHead }));

const notFound = page({
  html: render("/404"),
  head: `<meta name="robots" content="noindex" />`,
  title: "Page not found | Kiran Real Estate",
  description: "This page isn't here. Head back to the Kiran Real Estate home page.",
}).replace(/\s*<meta name="robots" content="index[^"]*" \/>/, "");
await writeFile(path.join(dist, "404.html"), notFound);

await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${home}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log("prerendered index.html and 404.html; wrote robots.txt and sitemap.xml");
