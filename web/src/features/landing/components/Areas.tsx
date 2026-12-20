import apartments from "@/assets/images/apartments.webp";
import tabebuia from "@/assets/images/tabebuia.webp";
import { MapPinIcon } from "@/shared/components";
import { AREAS } from "../data/content";
import { SectionHeading } from "./SectionHeading";

export function Areas() {
  return (
    <section aria-labelledby="areas-title" id="areas" className="bg-ocean-50">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <div>
          <SectionHeading
            id="areas-title"
            title="Bannerghatta Road, from Jayadeva to Gottigere"
            intro="We work where we live. Ask us what a listing won't tell you: which lanes waterlog in the monsoon, how the water supply really is, and how long the drive to Koramangala or Electronic City takes at 9 AM."
          />
          <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="Areas covered">
            {AREAS.map((area, i) => (
              <li
                key={area}
                data-reveal
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-medium transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  i === 0 ? "bg-ocean-700 text-white" : "bg-white text-ocean-900 ring-1 ring-ocean-200"
                }`}
              >
                {i === 0 && <MapPinIcon className="size-4 text-marigold-400" />}
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative pb-16 sm:pb-20">
          <img
            src={tabebuia}
            alt="Pink tabebuia trees in bloom over a Bengaluru street"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_30px_60px_-30px_rgb(14_58_102/0.5)]"
          />
          <img
            src={apartments}
            alt="White apartment towers in south Bengaluru"
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 -left-2 aspect-[4/3] w-[48%] rounded-[1.5rem] object-cover ring-8 ring-ocean-50 sm:-left-8 motion-safe:animate-float [animation-delay:-3s]"
          />
        </div>
      </div>
    </section>
  );
}
