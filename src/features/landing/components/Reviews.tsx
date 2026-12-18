import { StarRating } from "@/shared/components";
import { BUSINESS } from "@/shared/config/business";
import { FEATURED_REVIEW, REVIEWS } from "../data/content";
import type { Review } from "../types";

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="break-inside-avoid rounded-2xl bg-white/6 p-6 ring-1 ring-white/10">
      <StarRating rating={5} />
      <blockquote className="mt-3 text-lg leading-snug text-white">“{review.text}”</blockquote>
      <figcaption className="mt-4 text-sm text-canopy-200">
        {review.author}
        {review.localGuide ? ", Local Guide" : ""}, {review.year}
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" id="reviews" className="bg-canopy-900 text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <h2 id="reviews-title" className="text-lg font-semibold text-marigold-400">
              What clients say on Google
            </h2>
            <figure className="mt-6">
            <blockquote className=" text-[2.6rem] leading-[1] font-extrabold font-stretch-[80%] sm:text-6xl lg:text-7xl">
              “{FEATURED_REVIEW.text}”
            </blockquote>
            <figcaption className="mt-6 text-lg text-canopy-200">
              {FEATURED_REVIEW.author}, Google review, {FEATURED_REVIEW.year}
            </figcaption>
            </figure>
          </div>

          <div className="rounded-[1.75rem] bg-marigold-500 p-8 text-canopy-950">
            <p className="flex items-end gap-3">
              <span className="text-7xl leading-[0.8] font-extrabold font-stretch-[80%]">{BUSINESS.google.rating}</span>
              <span className="pb-1 font-semibold">out of 5</span>
            </p>
            <div className="mt-4 text-canopy-950">
              <StarRating rating={BUSINESS.google.rating} className="size-5" fillClassName="text-canopy-950" />
            </div>
            <p className="mt-3 font-medium">
              From {BUSINESS.google.reviewCount} Google reviews, the first one in {BUSINESS.servingSince}.
            </p>
            <a
              href={BUSINESS.google.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-canopy-900 px-5 font-semibold text-white hover:bg-canopy-800"
            >
              Read all reviews on Google
            </a>
          </div>
        </div>

        <div className="mt-16 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.author + review.year} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
