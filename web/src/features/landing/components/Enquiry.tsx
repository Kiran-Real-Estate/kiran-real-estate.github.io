import { type FormEvent, useId, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/shared/components";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { whatsappLink } from "@/shared/utils";
import { AREAS } from "../data/content";
import type { Enquiry as EnquiryValues, EnquiryIntent, PropertyType } from "../types";
import {
  ANYWHERE_NEARBY,
  BUDGET_LABELS,
  INTENT_LABELS,
  PROPERTY_LABELS,
  buildEnquiryMessage,
} from "../utils/buildEnquiryMessage";
import { Toran } from "./Toran";

const INTENTS = Object.keys(INTENT_LABELS) as EnquiryIntent[];
const PROPERTY_TYPES = Object.keys(PROPERTY_LABELS) as PropertyType[];

const BUDGET_PLACEHOLDERS: Record<EnquiryIntent, string> = {
  buy: "e.g. ₹90 lakh",
  rent: "e.g. ₹28,000",
  sell: "e.g. ₹1.2 crore",
  letOut: "e.g. ₹35,000",
};

const FIELD =
  "mt-2 h-13 w-full rounded-xl border-0 bg-white px-4 text-lg text-ocean-950 ring-1 ring-ocean-200 ring-inset placeholder:text-steel/70 focus:ring-2 focus:ring-ocean-700 focus:outline-none";

export function Enquiry() {
  const ids = useId();
  const [values, setValues] = useState<EnquiryValues>({
    intent: "buy",
    propertyType: "apartment",
    area: AREAS[0],
    budget: "",
    name: "",
  });
  const [nameError, setNameError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const update = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSent(false);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!values.name.trim()) {
      setNameError("Add your name so we know who we're talking to.");
      return;
    }
    setNameError(null);
    window.open(whatsappLink(buildEnquiryMessage(values)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section aria-labelledby="enquiry-title" id="enquire" className="bg-white">
      <Toran />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pt-16 lg:pb-28">
        <div>
          <h2
            id="enquiry-title"
            className="text-[2.6rem] leading-[0.95] font-extrabold font-stretch-[80%] tracking-[-0.01em] text-ocean-900 sm:text-[3.4rem]"
          >
            Tell us what you're looking for
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-steel">
            Pick a few details and your message opens in WhatsApp, ready to send. Nothing is stored on this website.
          </p>
          <div className="mt-10 border-t border-mist-200 pt-8">
            <p className="text-steel">Rather talk it through?</p>
            <a
              href={LINKS.call}
              className="mt-2 inline-flex items-center gap-3 text-3xl font-extrabold font-stretch-[85%] text-ocean-900 hover:text-ocean-700"
            >
              <PhoneIcon className="size-7 text-marigold-600" />
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-2 text-steel">{BUSINESS.hours}</p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          data-reveal
          className="rounded-[1.75rem] bg-gradient-to-br from-ocean-50 to-mist p-6 shadow-[0_24px_60px_-30px_rgb(14_58_102/0.4)] ring-1 ring-ocean-100 sm:p-9"
        >
          <fieldset>
            <legend className="font-semibold text-ocean-900">I want to</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {INTENTS.map((intent) => (
                <label key={intent} className="cursor-pointer">
                  <input
                    type="radio"
                    name="intent"
                    value={intent}
                    checked={values.intent === intent}
                    onChange={() => update("intent", intent)}
                    className="peer sr-only"
                  />
                  <span className="flex h-12 items-center justify-center rounded-xl bg-white font-semibold text-ocean-900 ring-1 ring-ocean-200 ring-inset transition duration-200 hover:-translate-y-0.5 hover:ring-ocean-600 peer-checked:bg-ocean-700 peer-checked:text-white peer-checked:ring-ocean-700 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-marigold-500">
                    {INTENT_LABELS[intent]}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor={`${ids}-type`} className="font-semibold text-ocean-900">
                Property type
              </label>
              <select
                id={`${ids}-type`}
                value={values.propertyType}
                onChange={(e) => update("propertyType", e.target.value as PropertyType)}
                className={FIELD}
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {PROPERTY_LABELS[type]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${ids}-area`} className="font-semibold text-ocean-900">
                Area
              </label>
              <select
                id={`${ids}-area`}
                value={values.area}
                onChange={(e) => update("area", e.target.value)}
                className={FIELD}
              >
                {[...AREAS, ANYWHERE_NEARBY].map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${ids}-budget`} className="font-semibold text-ocean-900">
                {BUDGET_LABELS[values.intent]} <span className="font-normal text-steel">(optional)</span>
              </label>
              <input
                id={`${ids}-budget`}
                type="text"
                inputMode="text"
                value={values.budget}
                onChange={(e) => update("budget", e.target.value)}
                placeholder={BUDGET_PLACEHOLDERS[values.intent]}
                className={FIELD}
              />
            </div>

            <div>
              <label htmlFor={`${ids}-name`} className="font-semibold text-ocean-900">
                Your name
              </label>
              <input
                id={`${ids}-name`}
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => {
                  update("name", e.target.value);
                  if (nameError) setNameError(null);
                }}
                aria-invalid={nameError ? true : undefined}
                aria-describedby={nameError ? `${ids}-name-error` : undefined}
                className={`${FIELD} ${nameError ? "ring-2 ring-red-700" : ""}`}
              />
              {nameError && (
                <p id={`${ids}-name-error`} className="mt-2 text-sm font-medium text-red-800">
                  {nameError}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2.5 btn-shine rounded-full bg-marigold-500 text-lg font-semibold text-ocean-950 shadow-[0_10px_24px_-10px_rgb(217_140_6/0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-marigold-400"
          >
            <WhatsAppIcon className="size-5" />
            Send on WhatsApp
          </button>

          <output className="mt-4 block min-h-6 text-center text-steel">
            {sent && "Your message is ready in WhatsApp. Press send there to reach us."}
          </output>
        </form>
      </div>
    </section>
  );
}
