import { BUSINESS } from "@/shared/config/business";

/** A wa.me link that opens a chat with Kiran Real Estate, with the message already typed. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  if (!message) return base;
  return `${base}?${new URLSearchParams({ text: message })}`;
}
