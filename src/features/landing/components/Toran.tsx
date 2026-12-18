import { useId } from "react";

/** Mango leaf, hanging from its stem at (0, 0). */
const LEAF = "M0 0C7 6 8 19 0 30C-8 19-7 6 0 0Z";

/**
 * A marigold-and-mango-leaf toran, the garland hung over the door on a
 * housewarming. Drawn as a repeating pattern so it stays crisp at any width.
 */
export function Toran({ className = "" }: { className?: string }) {
  const patternId = `toran-${useId()}`;

  return (
    <svg aria-hidden="true" className={`block h-20 w-full sm:h-24 ${className}`}>
      <defs>
        <pattern id={patternId} width="64" height="160" patternUnits="userSpaceOnUse">
          {/* The cord, sagging between knots. */}
          <path d="M0 5Q16 13 32 5T64 5" fill="none" strokeWidth="2" className="stroke-canopy-800" />

          {/* Marigold strand with a jasmine bead and a leaf at the tip. */}
          <g transform="translate(16 9)">
            <path d="M0 0V40" strokeWidth="1.2" className="stroke-canopy-800" />
            <circle cy="8" r="6" className="fill-marigold-500" />
            <circle cy="20" r="6" className="fill-marigold-600" />
            <circle cy="30" r="3" className="fill-white" />
            <circle cy="40" r="6" className="fill-marigold-500" />
            <path d={LEAF} transform="translate(0 46)" className="fill-canopy-600" />
          </g>

          {/* A single mango leaf between strands. */}
          <path d={LEAF} transform="translate(48 9) scale(1.1)" className="fill-canopy-700" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
