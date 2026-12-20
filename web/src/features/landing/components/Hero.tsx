import heroLarge from "@/assets/images/hero-tower.webp";
import heroSmall from "@/assets/images/hero-tower-sm.webp";
import {
  ButtonLink,
  ClockIcon,
  KeyIcon,
  MapPinIcon,
  PhoneIcon,
  StarRating,
  WhatsAppIcon,
} from "@/shared/components";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { whatsappLink, yearsServing } from "@/shared/utils";
import { HERO_REVIEW } from "../data/content";

/**
 * Rays fanned over the arch every 15°, alternating long and short. The SVG is
 * 1.5× the arch's width and centred on the arch's semicircle, whose radius is
 * therefore 333 units; rays start just outside it.
 */
const RAYS = Array.from({ length: 13 }, (_, i) => ({
  angle: -90 + i * 15,
  inner: 372,
  outer: i % 2 === 0 ? 480 : 435,
  delay: 120 + Math.abs(i - 6) * 70,
}));

function SunRays() {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true" className="pointer-events-none absolute top-[-20%] left-[-25%] w-[150%]">
      {RAYS.map((ray) => (
        <g key={ray.angle} transform={`rotate(${ray.angle} 500 500)`}>
          <line
            x1="500"
            x2="500"
            y1={500 - ray.inner}
            y2={500 - ray.outer}
            strokeWidth="11"
            strokeLinecap="round"
            className="stroke-marigold-500 motion-safe:animate-ray"
            style={{ transformOrigin: `500px ${500 - ray.inner}px`, animationDelay: `${ray.delay}ms` }}
          />
        </g>
      ))}
    </svg>
  );
}

export function Hero() {
  const years = yearsServing();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-ocean-100 via-ocean-50 to-mist text-ocean-950"
    >
      {/* Soft drifting light behind the hero. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -top-24 -left-24 size-[28rem] rounded-full bg-ocean-200/70 blur-3xl motion-safe:animate-blob" />
        <span className="absolute top-1/3 -right-32 size-[26rem] rounded-full bg-marigold-100 blur-3xl motion-safe:animate-blob [animation-delay:-6s]" />
        <span className="absolute -bottom-32 left-1/3 size-[22rem] rounded-full bg-ocean-100 blur-3xl motion-safe:animate-blob [animation-delay:-12s]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-16 lg:pb-24">
        <div>
          <a
            href={BUSINESS.google.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-white/80 py-2 pr-4 pl-3 text-sm text-steel shadow-sm ring-1 ring-ocean-200 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md motion-safe:animate-rise"
          >
            <StarRating rating={BUSINESS.google.rating} />
            <span>
              <strong className="font-semibold text-ocean-900">{BUSINESS.google.rating}</strong> on Google from{" "}
              {BUSINESS.google.reviewCount} reviews
            </span>
          </a>

          <h1
            id="hero-title"
            className="mt-7 text-[3.1rem] leading-[0.92] font-extrabold font-stretch-[78%] tracking-[-0.01em] text-ocean-900 sm:text-7xl lg:text-[5.4rem] motion-safe:animate-rise [animation-delay:120ms]"
          >
            Residential and commercial property across <span className="text-shimmer">south Bengaluru.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl motion-safe:animate-rise [animation-delay:240ms]">
            Since {BUSINESS.founded.display}, {BUSINESS.name} has helped people buy and sell residential and
            commercial buildings across Arekere, Jayanagar, BTM and Bannerghatta Road, along with plots and agricultural
            land. That's {years} years of checking the papers before anyone pays.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row motion-safe:animate-rise [animation-delay:360ms]">
            <ButtonLink href={LINKS.call} size="lg" icon={<PhoneIcon className="size-5" />}>
              Call {BUSINESS.phoneDisplay}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi, I found Kiran Real Estate on your website. I'm looking for a property.")}
              external
              size="lg"
              variant="outlineDark"
              icon={<WhatsAppIcon className="size-5" />}
            >
              WhatsApp us
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] lg:mr-0 lg:ml-auto">
          <SunRays />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-ocean-200 shadow-[0_30px_60px_-25px_rgb(14_58_102/0.45)] ring-8 ring-white/70 motion-safe:animate-arch">
            <picture>
              <source media="(min-width: 640px)" srcSet={heroLarge} />
              <img
                src={heroSmall}
                alt="A modern apartment tower with glass balconies and planters, seen from below against a blue sky"
                width={720}
                height={900}
                fetchPriority="high"
                className="size-full object-cover motion-safe:animate-kenburns"
              />
            </picture>
          </div>

          <figure className="absolute -bottom-8 -left-4 max-w-[17rem] rounded-2xl bg-white/95 p-5 text-ocean-950 shadow-[0_20px_50px_-20px_rgb(14_58_102/0.45)] ring-1 ring-ocean-100 backdrop-blur sm:-left-10 motion-safe:animate-float">
            <StarRating rating={5} />
            <blockquote className="mt-2 text-[1.05rem] leading-snug font-medium">“{HERO_REVIEW.text}”</blockquote>
            <figcaption className="mt-3 text-sm text-steel">
              {HERO_REVIEW.author}, Google review
            </figcaption>
          </figure>
        </div>
      </div>

      <ul className="mx-auto grid max-w-7xl grid-cols-1 border-t border-ocean-200/70 px-5 sm:grid-cols-3 sm:px-8">
        {[
          { icon: <KeyIcon className="size-6" />, title: `Since ${BUSINESS.founded.year}`, body: `Established ${BUSINESS.founded.display}` },
          { icon: <ClockIcon className="size-6" />, title: "Open every day", body: "9 AM to 9 PM, Sundays included" },
          { icon: <MapPinIcon className="size-6" />, title: "Walk-in office", body: "BTS Layout Main Road, Arekere" },
        ].map((fact) => (
          <li
            key={fact.title}
            data-reveal
            className="group flex items-start gap-4 border-ocean-200/70 py-6 not-last:border-b sm:not-last:border-r sm:not-last:border-b-0 sm:px-6 sm:first:pl-0"
          >
            <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-ocean-700 shadow-sm ring-1 ring-ocean-100 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-[-6deg] group-hover:bg-ocean-700 group-hover:text-white">
              {fact.icon}
            </span>
            <span>
              <span className="block font-semibold text-ocean-900">{fact.title}</span>
              <span className="text-steel">{fact.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
