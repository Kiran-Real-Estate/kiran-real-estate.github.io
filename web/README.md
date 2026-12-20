# Kiran Real Estate

Landing site for Kiran Real Estate, Arekere, Bengaluru. Built with Vite, React 19, Tailwind v4 and TypeScript.

```bash
cd web
npm install
npm run dev        # http://localhost:5174
npm run build      # typecheck, production build and prerender into dist/
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Phone, address, hours, Google rating | `src/shared/config/business.ts` (one place, used everywhere) |
| Services, reviews, areas, FAQs, steps | `src/features/landing/data/content.ts` |
| Colours and fonts | `@theme` block in `src/index.css` |
| Logo | `src/shared/components/Logo.tsx`, `public/favicon.svg`, `public/logo-mark.svg` |
| Page sections | `src/features/landing/components/` |
| Site address (canonical, sitemap) | `SITE_URL` in `src/shared/config/site.ts` |
| Search engine structured data | `src/seo/structuredData.ts` |

The enquiry form stores nothing: it builds a WhatsApp message and opens `wa.me` with it.

## Deploy and SEO

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml` at the repo root, which builds from this `web/` folder).

`npm run build` prerenders the page: `scripts/prerender.mjs` renders `src/entry-server.tsx` into
`dist/index.html` and `dist/404.html`, so search engines and link previews get the full content
without running JavaScript, then the browser hydrates it. The same step writes the canonical link,
JSON-LD structured data, `robots.txt` and `sitemap.xml` from `SITE_URL`. If the site moves to a
custom domain, change `SITE_URL` and nothing else.

Photographs are from Unsplash (free to use under the Unsplash License).
