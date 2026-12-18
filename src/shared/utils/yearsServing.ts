import { BUSINESS } from "@/shared/config/business";

/** Whole years since the first recorded client, so the copy never goes stale. */
export function yearsServing(now: Date = new Date()): number {
  return now.getFullYear() - BUSINESS.servingSince;
}
