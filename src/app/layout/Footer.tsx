import { Logo } from "@/shared/components";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { sectionHref } from "@/shared/config/site";
import { NAV_ITEMS } from "../navigation";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-canopy-950 pb-24 text-canopy-200 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="onDark" />
          <p className="mt-5 max-w-sm leading-relaxed">
            Homes, rentals, sites and agricultural land in Arekere and across south Bengaluru, from a broker who's been here since{" "}
            {BUSINESS.servingSince}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold text-white">On this page</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={sectionHref(item.href)} className="hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className="font-semibold text-white">Office</h2>
          <p className="mt-4 leading-relaxed">
            {BUSINESS.address.line1}
            <br />
            {BUSINESS.address.line2}
            <br />
            {BUSINESS.address.locality}
          </p>
          <p className="mt-3">{BUSINESS.hours}</p>
          <a href={LINKS.call} className="mt-3 inline-block font-semibold text-marigold-400 hover:text-marigold-500">
            {BUSINESS.phoneDisplay}
          </a>
          <a href={LINKS.email} className="mt-2 block break-all hover:text-white">
            {BUSINESS.email}
          </a>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-canopy-200/80 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {YEAR} {BUSINESS.name}, Bengaluru
          </p>
          <p>
            Photographs from{" "}
            <a href="https://unsplash.com" className="underline underline-offset-2 hover:text-white">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
