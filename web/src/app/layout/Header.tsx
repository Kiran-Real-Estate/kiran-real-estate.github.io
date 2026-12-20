import { useEffect, useState } from "react";
import { ButtonLink, CloseIcon, Logo, MenuIcon, PhoneIcon } from "@/shared/components";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { SITE_BASE, sectionHref } from "@/shared/config/site";
import { NAV_ITEMS } from "../navigation";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${scrolled || menuOpen ? "bg-white/85 shadow-[0_8px_30px_-12px_rgb(14_58_102/0.25)] backdrop-blur-lg" : "bg-ocean-100"}`}
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-marigold-500 px-4 py-2 font-semibold text-ocean-950 focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href={SITE_BASE} aria-label={`${BUSINESS.name}, home`}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={sectionHref(item.href)} className="nav-link text-[0.95rem] font-medium text-ocean-900 hover:text-ocean-700">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Phones get the fixed call bar at the bottom instead. */}
          <span className="hidden sm:block">
            <ButtonLink href={LINKS.call} icon={<PhoneIcon className="size-4.5" />}>
              {BUSINESS.phoneDisplay}
            </ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full text-ocean-900 ring-1 ring-ocean-200 lg:hidden"
          >
            {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-ocean-100 px-5 pt-2 pb-6 sm:px-8 lg:hidden motion-safe:animate-drop">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={sectionHref(item.href)}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-ocean-100 py-4 text-xl font-semibold text-ocean-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
