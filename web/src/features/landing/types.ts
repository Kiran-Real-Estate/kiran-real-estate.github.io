export type ServiceId = "buy" | "commercial" | "rent" | "sell" | "plots" | "agricultural" | "paperwork";

export type Service = {
  id: ServiceId;
  title: string;
  body: string;
  /** Pre-typed WhatsApp message for this service's "Ask" link. */
  whatsappMessage: string;
  linkLabel: string;
  image?: { src: string; alt: string };
};

export type ProcessStep = {
  title: string;
  body: string;
};

export type Review = {
  author: string;
  /** Year the review was posted on Google. */
  year: number;
  text: string;
  localGuide?: boolean;
};

export type Faq = {
  question: string;
  answer: string;
};

export type EnquiryIntent = "buy" | "rent" | "sell" | "letOut";

export type PropertyType = "apartment" | "independentHouse" | "villa" | "site" | "agricultural" | "commercial";

export type Enquiry = {
  intent: EnquiryIntent;
  propertyType: PropertyType;
  area: string;
  budget: string;
  name: string;
};
