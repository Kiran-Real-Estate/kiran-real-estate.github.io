/**
 * The business's public facts, in one place. Everything here was taken from the
 * Google Business listing (checked Dec 2026); change it here and every section,
 * button and link on the site follows.
 */
export const BUSINESS = {
  name: "Kiran Real Estate",
  nameKannada: "ಕಿರಣ್ ರಿಯಲ್ ಎಸ್ಟೇಟ್",

  phoneDisplay: "98806 59010",
  phoneE164: "+919880659010",
  /** WhatsApp is on a different number from the one for calls. */
  whatsappNumber: "919964562227",
  email: "kiranrealestate18@gmail.com",

  address: {
    line1: "863, BTS Layout Main Road",
    line2: "Jai Maruthi Layout, Venugopal Reddy Layout",
    locality: "Arekere, Bengaluru 560076",
    landmark: "Near BDA 80 Feet Road",
  },
  hours: "Open every day, 9 AM to 9 PM",

  google: {
    rating: 4.7,
    reviewCount: 31,
    /** The listing the owner shared; opens the Google profile with all reviews. */
    profileUrl: "https://share.google/AtcPIiCvgEI8eoJzm",
    /** The oldest review on the listing. Not the founding year. */
    firstReviewYear: 2016,
  },
  /** Established on Independence Day, 15 August 1986. */
  founded: { year: 1986, month: 8, day: 15, display: "15 August 1986", iso: "1986-08-15" },
} as const;

const MAPS_QUERY = encodeURIComponent(
  `${BUSINESS.name}, ${BUSINESS.address.line1}, ${BUSINESS.address.locality}`,
);

export const LINKS = {
  call: `tel:${BUSINESS.phoneE164}`,
  email: `mailto:${BUSINESS.email}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`,
  mapEmbed: `https://maps.google.com/maps?q=${MAPS_QUERY}&z=16&output=embed`,
} as const;
