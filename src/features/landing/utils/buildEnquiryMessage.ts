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
  const article = enquiry.intent === "buy" || enquiry.intent === "rent" ? (/^[aeiou]/.test(property) ? "an " : "a ") : "";
  const where = enquiry.area === ANYWHERE_NEARBY ? "around Arekere" : `in ${enquiry.area}`;

  const lines = [
    `Hi Kiran Real Estate, this is ${enquiry.name.trim()}.`,
    `${INTENT_PHRASES[enquiry.intent]} ${article}${property} ${where}.`,
  ];
  if (enquiry.budget.trim()) lines.push(`${BUDGET_LABELS[enquiry.intent]}: ${enquiry.budget.trim()}`);
  lines.push("(Sent from your website)");
  return lines.join("\n");
}
