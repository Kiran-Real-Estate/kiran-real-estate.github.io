import { ButtonLink, ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/shared/components";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { whatsappLink } from "@/shared/utils";

export function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="bg-ocean-50">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-32">
        <div>
          <h2
            id="contact-title"
            className="text-[2.6rem] leading-[0.95] font-extrabold font-stretch-[80%] tracking-[-0.01em] text-ocean-900 sm:text-[3.4rem]"
          >
            Drop by the office
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-steel">
            Come in for a chat, no appointment needed. We're often out on site visits, so call ahead and we'll make
            sure someone is there.
          </p>

          <dl className="mt-10 space-y-7">
            <div data-reveal className="flex gap-4">
              <dt>
                <MapPinIcon className="size-6 text-ocean-700" />
                <span className="sr-only">Address</span>
              </dt>
              <dd className="text-lg leading-relaxed text-ocean-900">
                <address className="not-italic">
                  {BUSINESS.address.line1}
                  <br />
                  {BUSINESS.address.line2}
                  <br />
                  {BUSINESS.address.locality}
                </address>
                <span className="text-steel">{BUSINESS.address.landmark}</span>
              </dd>
            </div>
            <div data-reveal className="flex gap-4">
              <dt>
                <ClockIcon className="size-6 text-ocean-700" />
                <span className="sr-only">Hours</span>
              </dt>
              <dd className="text-lg text-ocean-900">{BUSINESS.hours}</dd>
            </div>
            <div data-reveal className="flex gap-4">
              <dt>
                <PhoneIcon className="size-6 text-ocean-700" />
                <span className="sr-only">Phone</span>
              </dt>
              <dd>
                <a href={LINKS.call} className="text-lg font-semibold text-ocean-900 underline decoration-marigold-500 decoration-2 underline-offset-4">
                  {BUSINESS.phoneDisplay}
                </a>
              </dd>
            </div>
            <div data-reveal className="flex gap-4">
              <dt>
                <MailIcon className="size-6 text-ocean-700" />
                <span className="sr-only">Email</span>
              </dt>
              <dd className="min-w-0">
                <a href={LINKS.email} className="text-lg font-semibold break-all text-ocean-900 underline decoration-marigold-500 decoration-2 underline-offset-4">
                  {BUSINESS.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={LINKS.directions} external variant="ocean" icon={<MapPinIcon className="size-5" />}>
              Get directions
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi, I'd like to visit the Kiran Real Estate office.")}
              external
              variant="outlineDark"
              icon={<WhatsAppIcon className="size-5" />}
            >
              Message before you come
            </ButtonLink>
          </div>
        </div>

        <div data-reveal className="min-h-96 overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(14_58_102/0.5)] ring-1 ring-ocean-200">
          <iframe
            title={`Map showing ${BUSINESS.name} in Arekere`}
            src={LINKS.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-96 border-0"
          />
        </div>
      </div>
    </section>
  );
}
