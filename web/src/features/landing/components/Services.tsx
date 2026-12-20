import { DocumentCheckIcon, WhatsAppIcon } from "@/shared/components";
import { whatsappLink } from "@/shared/utils";
import { DOCUMENTS, SERVICES } from "../data/content";
import type { Service, ServiceId } from "../types";
import { SectionHeading } from "./SectionHeading";

const LAYOUT: Record<ServiceId, { cell: string; image: string }> = {
  // Flats and commercial lead with the large cards; sites and farm land sit lower and smaller.
  buy: { cell: "lg:col-span-3", image: "aspect-[16/10]" },
  commercial: { cell: "lg:col-span-3", image: "aspect-[16/10]" },
  rent: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  sell: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  plots: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  agricultural: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  paperwork: { cell: "lg:col-span-4", image: "" },
};

function AskLink({ service, tone }: { service: Service; tone: "light" | "dark" }) {
  return (
    <a
      href={whatsappLink(service.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`mt-auto inline-flex items-center gap-2 pt-5 font-semibold underline decoration-2 underline-offset-4 ${
        tone === "light"
          ? "text-ocean-800 decoration-marigold-500 hover:text-ocean-600"
          : "text-white decoration-marigold-400/60 hover:decoration-marigold-400"
      }`}
    >
      <WhatsAppIcon className="size-4.5" />
      {service.linkLabel}
    </a>
  );
}

function PhotoCard({ service }: { service: Service }) {
  const layout = LAYOUT[service.id];
  return (
    <article data-reveal
      className={`lift group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_30px_-18px_rgb(14_58_102/0.35)] ring-1 ring-ocean-100 ${layout.cell}`}>
      {service.image && (
        <img
          src={service.image.src}
          alt={service.image.alt}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${layout.image}`}
        />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl font-bold font-stretch-[88%] text-ocean-900">{service.title}</h3>
        <p className="mt-2 leading-relaxed text-steel">{service.body}</p>
        <AskLink service={service} tone="light" />
      </div>
    </article>
  );
}

function PaperworkCard({ service }: { service: Service }) {
  return (
    <article data-reveal
      className={`relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-ocean-700 to-ocean-800 p-6 text-white sm:p-7 ${LAYOUT.paperwork.cell}`}>
      <span aria-hidden="true" className="absolute -top-20 -right-16 -z-10 size-72 rounded-full bg-ocean-600/50 blur-3xl motion-safe:animate-blob" />
      <DocumentCheckIcon className="size-9 text-marigold-400" />
      <h3 className="mt-5 text-2xl font-bold font-stretch-[88%]">{service.title}</h3>
      <p className="mt-2 leading-relaxed text-ocean-100">{service.body}</p>
      <ul className="mt-5 grid gap-x-8 gap-y-2.5 border-t border-white/15 pt-5 sm:grid-cols-2">
        {DOCUMENTS.map((doc) => (
          <li key={doc} className="flex gap-3 text-ocean-50">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-marigold-500" />
            {doc}
          </li>
        ))}
      </ul>
      <AskLink service={service} tone="dark" />
    </article>
  );
}

export function Services() {
  return (
    <section aria-labelledby="services-title" id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        id="services-title"
        title="Residential and commercial property, to buy or sell"
        intro="Buying and selling residential and commercial buildings is our core, and we deal in plots and agricultural land too. Whatever the property, we see it through from the first visit to registration."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {SERVICES.map((service) =>
          service.id === "paperwork" ? (
            <PaperworkCard key={service.id} service={service} />
          ) : (
            <PhotoCard key={service.id} service={service} />
          ),
        )}
      </div>
    </section>
  );
}
