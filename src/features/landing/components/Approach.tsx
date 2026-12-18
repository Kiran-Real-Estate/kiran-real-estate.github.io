import swingBalcony from "@/assets/images/swing-balcony.webp";
import { BUSINESS } from "@/shared/config/business";
import { SectionHeading } from "./SectionHeading";

const PROMISES = [
  {
    title: "Papers before payment",
    body: "Title, Khata and encumbrance certificate are checked before you hand over a token advance.",
  },
  {
    title: "Prices from real deals",
    body: "Guidance based on what property on your street actually sold or rented for, not what a portal says.",
  },
  {
    title: "One person, start to finish",
    body: "The person who shows you the house is the one at the registration office with you.",
  },
  {
    title: "An office you can walk into",
    body: `${BUSINESS.address.line1}, open every day from 9 AM to 9 PM.`,
  },
];

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-32">
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <img
            src={swingBalcony}
            alt="A bright balcony with a wooden swing looking out over green hills"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-t-full object-cover"
          />
          <p className="absolute right-0 -bottom-5 rounded-full bg-marigold-500 px-5 py-2.5 font-semibold text-canopy-950 sm:-right-6">
            Gruhapravesha, sorted.
          </p>
        </div>

        <div>
          <SectionHeading
            id="approach-title"
            title="Property is the biggest cheque most families ever write"
            intro="So it should go to someone you can sit across the table from. That's why people in Arekere keep coming back to Kiran Real Estate, and send their relatives too."
          />
          <dl className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {PROMISES.map((promise) => (
              <div key={promise.title} className="border-t-2 border-canopy-800 pt-5">
                <dt className="text-xl font-bold font-stretch-[88%] text-canopy-900">{promise.title}</dt>
                <dd className="mt-2 leading-relaxed text-moss">{promise.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
