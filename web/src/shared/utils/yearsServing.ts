import { BUSINESS } from "@/shared/config/business";

/** Whole years since the business was founded, so the copy never goes stale. */
export function yearsServing(now: Date = new Date()): number {
  const { year, month, day } = BUSINESS.founded;
  const beforeAnniversary = now.getMonth() + 1 < month || (now.getMonth() + 1 === month && now.getDate() < day);
  return now.getFullYear() - year - (beforeAnniversary ? 1 : 0);
}
