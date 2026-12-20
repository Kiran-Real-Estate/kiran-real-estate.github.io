import { useEffect } from "react";

const STAGGER_MS = 90;
const MAX_STAGGER_MS = 450;
/** The reveal transition is 700 ms (1400 ms for lines); wait it out. */
const SETTLE_MS = 1500;

/**
 * Fades [data-reveal] elements in as they scroll into view. Siblings that
 * reveal together are staggered so rows of cards cascade rather than pop.
 * The hidden starting state lives in index.css, behind the .js class.
 */
export function useScrollReveal(deps: unknown[] = []) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
        entering.forEach((el) => {
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((child) => entering.includes(child as HTMLElement))
            : [el];
          const delay = Math.min(siblings.indexOf(el) * STAGGER_MS, MAX_STAGGER_MS);
          el.style.setProperty("--reveal-delay", `${delay}ms`);
          el.classList.add("is-visible");
          observer.unobserve(el);
          // Once in place, drop the reveal styles so hover transforms work normally.
          window.setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.style.removeProperty("--reveal-delay");
          }, delay + SETTLE_MS);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
