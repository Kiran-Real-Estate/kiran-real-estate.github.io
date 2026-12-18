import type { Enquiry, EnquiryIntent, PropertyType } from "../types";

export const INTENT_LABELS: Record<EnquiryIntent, string> = {
  buy: "Buy",
  rent: "Rent",
  sell: "Sell",
  letOut: "Let out",
};

export const PROPERTY_LABELS: Record<PropertyType, string> = {
  apartment: "Apartment",
  independentHouse: "Independent house",
  villa: "Villa",
  site: "Site or plot",
  agricultural: "Agricultural land",
  commercial: "Shop or office",
};

/** What the visitor wants, phrased the way they would say it to us. */
const INTENT_PHRASES: Record<EnquiryIntent, string> = {
  buy: "I'm looking to buy",
  rent: "I'm looking to rent",
  sell: "I'd like to sell my",
  letOut: "I'd like to rent out my",
};

export const BUDGET_LABELS: Record<EnquiryIntent, string> = {
  buy: "Budget",
  rent: "Monthly rent budget",
  sell: "Expected price",
  letOut: "Expected monthly rent",
};

export const ANYWHERE_NEARBY = "Anywhere nearby";

export function buildEnquiryMessage(enquiry: Enquiry): string {
  const property = PROPERTY_LABELS[enquiry.propertyType].toLowerCase();
  const isLand = enquiry.propertyType === "agricultural";
  const needsArticle = (enquiry.intent === "buy" || enquiry.intent === "rent") && !isLand;
  const article = needsArticle ? (/^[aeiou]/.test(property) ? "an " : "a ") : "";
  const nearby = isLand ? "on the south side of Bengaluru" : "around Arekere";
  const where = enquiry.area === ANYWHERE_NEARBY ? nearby : `in ${enquiry.area}`;

  const lines = [
    `Hi Kiran Real Estate, this is ${enquiry.name.trim()}.`,
    `${INTENT_PHRASES[enquiry.intent]} ${article}${property} ${where}.`,
  ];
  if (enquiry.budget.trim()) lines.push(`${BUDGET_LABELS[enquiry.intent]}: ${enquiry.budget.trim()}`);
  lines.push("(Sent from your website)");
  return lines.join("\n");
}
