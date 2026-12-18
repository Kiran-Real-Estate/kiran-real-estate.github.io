import agriculturalLand from "@/assets/images/agricultural-land.webp";
import independentHouse from "@/assets/images/independent-house.webp";
import livingRoom from "@/assets/images/living-room.webp";
import plotsAerial from "@/assets/images/plots-aerial.webp";
import rentalDusk from "@/assets/images/rental-dusk.webp";
import type { Faq, ProcessStep, Review, Service } from "../types";

/** In display order: buying and plots lead, since the Google listing itself opens on a site photo. */
export const SERVICES: Service[] = [
  {
    id: "buy",
    title: "Buy a home",
    body: "Apartments, independent houses and villas around Arekere. We shortlist what fits your budget and take you to see each one.",
    whatsappMessage: "Hi, I'm looking to buy a home near Arekere.",
    linkLabel: "Ask about buying",
    image: { src: independentHouse, alt: "Two-storey independent house with a sloping tiled roof and a garden" },
  },
  {
    id: "plots",
    title: "Plots and sites",
    body: "BDA and BMRDA-approved sites in new layouts around south Bengaluru. We walk the plot with you, then check the layout approval and title before you commit.",
    whatsappMessage: "Hi, I'm interested in buying a site or plot.",
    linkLabel: "Ask about sites",
    image: { src: plotsAerial, alt: "Aerial view of plots and roads among green trees" },
  },
  {
    id: "agricultural",
    title: "Agricultural land",
    body: "Farm land on the south side of Bengaluru. We check the RTC (pahani), mutation records and survey sketch before you commit.",
    whatsappMessage: "Hi, I'm interested in agricultural land on the south side of Bengaluru.",
    linkLabel: "Ask about farm land",
    image: { src: agriculturalLand, alt: "Green paddy fields, coconut palms and granite rocks in the countryside" },
  },
  {
    id: "rent",
    title: "Rent a home",
    body: "1, 2 and 3 BHK flats and houses for families and working professionals, close to offices on Bannerghatta Road and the Outer Ring Road.",
    whatsappMessage: "Hi, I'm looking for a house on rent near Arekere.",
    linkLabel: "Ask about rentals",
    image: { src: rentalDusk, alt: "Apartment blocks with lit windows in the evening" },
  },
  {
    id: "sell",
    title: "Sell or let out your property",
    body: "A realistic price based on recent deals nearby, and serious buyers or tenants brought to your door.",
    whatsappMessage: "Hi, I'd like to sell or rent out my property.",
    linkLabel: "Talk about your property",
    image: { src: livingRoom, alt: "Bright living room with sofas, a rug and potted plants" },
  },
  {
    id: "paperwork",
    title: "Paperwork, sorted",
    body: "We help you gather and check the documents that matter before money changes hands.",
    whatsappMessage: "Hi, I need help checking property documents.",
    linkLabel: "Get help with documents",
  },
];

/** The documents listed on the paperwork card. */
export const DOCUMENTS = [
  "Title deed and mother deed",
  "Khata and property tax receipts",
  "Encumbrance certificate",
  "Approved plan, OC and CC",
  "Sale or rental agreement",
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Tell us what you need",
    body: "Call, WhatsApp or walk into the office. Area, budget, size, and when you want to move.",
  },
  {
    title: "See the right properties",
    body: "We shortlist what fits and arrange visits, so your Saturday isn't spent on places that were never going to work.",
  },
  {
    title: "Check the papers",
    body: "Title, Khata, EC and approvals are checked before you pay a token advance.",
  },
  {
    title: "Agree, register, move in",
    body: "Price settled, agreement drafted, registration at the sub-registrar's office, then the keys.",
  },
];

export const AREAS = [
  "Arekere",
  "Hulimavu",
  "BTM Layout 2nd Stage",
  "Bannerghatta Road",
  "Bilekahalli",
  "Vijaya Bank Layout",
  "JP Nagar",
  "Jayanagar",
  "Kodichikkanahalli",
  "Begur",
  "Mico Layout",
  "Gottigere",
  "Hongasandra",
] as const;

/** Quoted as posted on Google, light punctuation only. Surnames shortened to an initial. */
export const HERO_REVIEW: Review = {
  author: "Ravi G.",
  year: 2020,
  text: "Very nice person, we finished good deal and extremely helpful.",
};

export const FEATURED_REVIEW: Review = {
  author: "Venkatesh M.",
  year: 2020,
  text: "Tnq u Kiran for settled the house I got very good price",
};

export const REVIEWS: Review[] = [
  { author: "M. N. Ramegowda", year: 2026, text: "Excellent service." },
  { author: "Bhagya L.", year: 2025, text: "Excellent in real estate service 😄" },
  { author: "Abhishek G.", year: 2020, text: "Very nice person and good deal done, thanking you." },
  { author: "Amjad P.", year: 2019, text: "Excellent service and good job.", localGuide: true },
  { author: "Yashwanth M.", year: 2025, text: "Very good experience in real estate field 🙏" },
  { author: "Yogesh S.", year: 2016, text: "Good service, keep it up.", localGuide: true },
];

export const FAQS: Faq[] = [
  {
    question: "Which areas do you work in?",
    answer:
      "Mainly Arekere and the Bannerghatta Road belt: Hulimavu, BTM 2nd Stage, Bilekahalli, Vijaya Bank Layout, JP Nagar, Jayanagar, Begur and Gottigere. For agricultural land, we cover the south side of Bengaluru. If you're looking a little further out, ask anyway. We'll tell you honestly whether we can help.",
  },
  {
    question: "What documents should I check before buying a house or site in Bengaluru?",
    answer:
      "At minimum: the title deed and the chain of earlier sale deeds, the Khata (e-Khata) and recent tax receipts, an encumbrance certificate covering at least 13 years, and the approved building plan or layout approval. For apartments, also the occupancy certificate (OC), the commencement certificate (CC) and RERA registration for new projects. We help you collect and go through each one before you pay an advance.",
  },
  {
    question: "Can you help with a rental agreement?",
    answer:
      "Yes. Once you and the owner agree on rent, deposit and notice period, we can get the rental agreement drafted and printed on e-stamp paper for both sides to sign.",
  },
  {
    question: "I want to sell or rent out my property. What do you need from me?",
    answer:
      "Your property's location, size, and the documents you have. We'll visit, suggest a price based on recent deals nearby, and bring buyers or tenants who are actually ready to decide.",
  },
  {
    question: "Do I need an appointment to visit the office?",
    answer:
      "No. The office on BTS Layout Main Road is open every day from 9 AM to 9 PM. We're often out on site visits, so a quick call before you come saves you a wait.",
  },
  {
    question: "How is brokerage decided?",
    answer:
      "It depends on whether you're buying, selling or renting. Ask on your first call: the fee is agreed upfront, before any visits, so there are no surprises at registration.",
  },
];
