# Kiran Real Estate

Landing site for Kiran Real Estate, Arekere, Bengaluru. Built with Vite, React 19, Tailwind v4 and TypeScript.

```bash
npm install
npm run dev        # http://localhost:5174
npm run build      # typecheck + production build into dist/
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

The enquiry form stores nothing: it builds a WhatsApp message and opens `wa.me` with it.

For a GitHub Pages project deploy, build with `BASE_PATH=/<repo>/ npm run build`.

Photographs are from Unsplash (free to use under the Unsplash License).
