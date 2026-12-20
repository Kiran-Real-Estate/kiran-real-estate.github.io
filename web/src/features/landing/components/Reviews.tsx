import { StarRating } from "@/shared/components";
import { BUSINESS } from "@/shared/config/business";
import { FEATURED_REVIEW, REVIEWS } from "../data/content";
import type { Review } from "../types";

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure
      data-reveal
      className="lift break-inside-avoid rounded-2xl bg-white p-6 shadow-[0_10px_30px_-18px_rgb(14_58_102/0.35)] ring-1 ring-ocean-100"
    >
      <StarRating rating={5} />
      <blockquote className="mt-3 text-lg leading-snug text-ocean-950">“{review.text}”</blockquote>
      <figcaption className="mt-4 text-sm text-steel">
        {review.author}
        {review.localGuide ? ", Local Guide" : ""}, {review.year}
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" id="reviews" className="bg-gradient-to-b from-ocean-50 to-ocean-100 text-ocean-950">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <h2 id="reviews-title" className="text-lg font-semibold text-ocean-700">
              What clients say on Google
            </h2>
            <figure data-reveal className="mt-6">
            <blockquote className="text-[2.6rem] text-ocean-900 leading-[1] font-extrabold font-stretch-[80%] sm:text-6xl lg:text-7xl">
              “{FEATURED_REVIEW.text}”
            </blockquote>
            <figcaption className="mt-6 text-lg text-steel">
              {FEATURED_REVIEW.author}, Google review, {FEATURED_REVIEW.year}
            </figcaption>
            </figure>
          </div>

          <div
            data-reveal
            className="lift rounded-[1.75rem] bg-gradient-to-br from-marigold-400 to-marigold-500 p-8 text-ocean-950 shadow-[0_24px_50px_-24px_rgb(217_140_6/0.7)]"
          >
            <p className="flex items-end gap-3">
              <span className="text-7xl leading-[0.8] font-extrabold font-stretch-[80%]">{BUSINESS.google.rating}</span>
              <span className="pb-1 font-semibold">out of 5</span>
            </p>
            <div className="mt-4 text-ocean-950">
              <StarRating rating={BUSINESS.google.rating} className="size-5" fillClassName="text-ocean-950" />
            </div>
            <p className="mt-3 font-medium">
              From {BUSINESS.google.reviewCount} Google reviews, the first one in {BUSINESS.google.firstReviewYear}.
            </p>
            <a
              href={BUSINESS.google.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-ocean-900 px-5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ocean-800"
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
