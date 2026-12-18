import { DocumentCheckIcon, WhatsAppIcon } from "@/shared/components";
import { whatsappLink } from "@/shared/utils";
import { DOCUMENTS, SERVICES } from "../data/content";
import type { Service, ServiceId } from "../types";
import { SectionHeading } from "./SectionHeading";

const LAYOUT: Record<ServiceId, { cell: string; image: string }> = {
  buy: { cell: "lg:col-span-3", image: "aspect-[16/10]" },
  plots: { cell: "lg:col-span-3", image: "aspect-[16/10]" },
  agricultural: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  rent: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  sell: { cell: "lg:col-span-2", image: "aspect-[4/3]" },
  paperwork: { cell: "lg:col-span-6", image: "" },
};

function AskLink({ service, tone }: { service: Service; tone: "light" | "dark" }) {
  return (
    <a
      href={whatsappLink(service.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`mt-auto inline-flex items-center gap-2 pt-5 font-semibold underline decoration-2 underline-offset-4 ${
        tone === "light"
          ? "text-canopy-800 decoration-marigold-500 hover:text-canopy-600"
          : "text-marigold-400 decoration-marigold-400/40 hover:decoration-marigold-400"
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
    <article className={`flex flex-col overflow-hidden rounded-[1.75rem] bg-white ${layout.cell}`}>
      {service.image && (
        <img
          src={service.image.src}
          alt={service.image.alt}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover ${layout.image}`}
        />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl font-bold font-stretch-[88%] text-canopy-900">{service.title}</h3>
        <p className="mt-2 leading-relaxed text-moss">{service.body}</p>
        <AskLink service={service} tone="light" />
      </div>
    </article>
  );
}

function PaperworkCard({ service }: { service: Service }) {
  return (
    <article className={`flex flex-col rounded-[1.75rem] bg-canopy-800 p-6 text-white sm:p-7 ${LAYOUT.paperwork.cell}`}>
      <DocumentCheckIcon className="size-9 text-marigold-400" />
      <h3 className="mt-5 text-2xl font-bold font-stretch-[88%]">{service.title}</h3>
      <p className="mt-2 leading-relaxed text-canopy-100">{service.body}</p>
      <ul className="mt-5 grid gap-x-8 gap-y-2.5 border-t border-white/10 pt-5 lg:grid-cols-3">
        {DOCUMENTS.map((doc) => (
          <li key={doc} className="flex gap-3 text-canopy-50">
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
        title="Buying, renting, selling or a site of your own"
        intro="Whatever brings you to Bannerghatta Road, we handle it end to end, from the first visit to the day you get the keys."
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
