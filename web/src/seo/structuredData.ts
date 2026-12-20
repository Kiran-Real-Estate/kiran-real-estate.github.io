import { AREAS, FAQS, SERVICES } from "@/features/landing/data/content";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { SITE_URL } from "@/shared/config/site";

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * schema.org data for the home page, built from the same content the page
 * shows so the two never drift apart. Search engines read it from a
 * <script type="application/ld+json"> tag that the prerender step writes.
 */
export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": BUSINESS_ID,
        name: BUSINESS.name,
        alternateName: BUSINESS.nameKannada,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/apple-touch-icon.png`,
        image: `${SITE_URL}/og-image.jpg`,
        telephone: BUSINESS.phoneE164,
        email: BUSINESS.email,
        foundingDate: BUSINESS.founded.iso,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}, Arekere`,
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560076",
          addressCountry: "IN",
        },
        hasMap: LINKS.directions,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        areaServed: [
          ...AREAS.map((area) => ({ "@type": "Place", name: `${area}, Bengaluru` })),
          { "@type": "Place", name: "South Bengaluru" },
        ],
        makesOffer: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.body },
        })),
        sameAs: [BUSINESS.google.profileUrl],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: BUSINESS.name,
        inLanguage: "en-IN",
        publisher: { "@id": BUSINESS_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}
