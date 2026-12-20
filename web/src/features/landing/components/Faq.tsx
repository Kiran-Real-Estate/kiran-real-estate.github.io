import { PlusIcon } from "@/shared/components";
import { FAQS } from "../data/content";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          id="faq-title"
          title="Questions people ask before calling"
          intro="Straight answers. If yours isn't here, we're a phone call away."
        />
      </div>

      <div className="divide-y divide-ocean-200 border-y border-ocean-200">
        {FAQS.map((faq) => (
          <details key={faq.question} data-reveal className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-xl font-semibold text-ocean-900 transition-colors hover:text-ocean-700 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <PlusIcon className="mt-1 size-6 shrink-0 text-ocean-700 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-7 text-lg leading-relaxed text-steel motion-safe:group-open:animate-rise">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
