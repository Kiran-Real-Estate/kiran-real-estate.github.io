import { PROCESS_STEPS } from "../data/content";
import { SectionHeading } from "./SectionHeading";

/** A true sequence, so the steps are numbered and joined by a line. */
export function Process() {
  return (
    <section aria-labelledby="process-title" id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        id="process-title"
        title="From first call to the keys in your hand"
        intro="Four steps, with us alongside you for every one."
      />

      <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden="true" data-reveal="line"
          className="absolute top-7 right-[12%] left-7 hidden h-0.5 origin-left bg-gradient-to-r from-marigold-500 via-ocean-600 to-ocean-200 lg:block" />
        {PROCESS_STEPS.map((step, i) => (
          <li key={step.title} data-reveal className="group relative">
            <span className="relative grid size-14 place-items-center rounded-full bg-marigold-500 text-2xl font-extrabold text-ocean-950 shadow-[0_10px_24px_-10px_rgb(217_140_6/0.9)] ring-8 ring-mist transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
              {i + 1}
            </span>
            <h3 className="mt-6 text-2xl font-bold font-stretch-[88%] text-ocean-900">{step.title}</h3>
            <p className="mt-2 max-w-xs leading-relaxed text-steel">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
