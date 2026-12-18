/** Where the site is served from (Vite's `base`), always ending in "/". */
export const SITE_BASE = import.meta.env.BASE_URL;

/**
 * The public address of the site, without a trailing slash. Canonical links,
 * the sitemap and structured data are built from it: change it here if the
 * site moves to a custom domain.
 */
export const SITE_URL = "https://kiran-real-estate.github.io";

/** A landing-page section link that also works from other routes, e.g. the 404 page. */
export function sectionHref(hash: `#${string}`): string {
  return `${SITE_BASE}${hash}`;
}
