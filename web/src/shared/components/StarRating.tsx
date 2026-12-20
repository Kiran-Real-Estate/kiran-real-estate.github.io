import { StarIcon } from "./Icons";

/** Five stars filled to the exact rating, e.g. 4.7 fills the last star to 70%. */
export function StarRating({
  rating,
  className = "size-4",
  fillClassName = "text-marigold-500",
}: {
  rating: number;
  className?: string;
  fillClassName?: string;
}) {
  return (
    // A group of SVGs read as one image: "Rated 4.7 out of 5". There is no native tag for that.
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
    <span className="inline-flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block">
            <StarIcon className={`${className} text-current opacity-25`} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <StarIcon className={`${className} ${fillClassName}`} />
            </span>
          </span>
        );
      })}
    </span>
  );
}
