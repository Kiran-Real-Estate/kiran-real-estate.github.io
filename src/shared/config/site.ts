/** Where the site is served from (Vite's `base`), always ending in "/". */
export const SITE_BASE = import.meta.env.BASE_URL;

/** A landing-page section link that also works from other routes, e.g. the 404 page. */
export function sectionHref(hash: `#${string}`): string {
  return `${SITE_BASE}${hash}`;
}
