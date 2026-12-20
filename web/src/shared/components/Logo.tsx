import { BUSINESS } from "@/shared/config/business";

/** Window grid for a building: columns × rows of small squares from a top-left corner. */
function windows(x: number, y: number, cols: number, rows: number, step = 3.8, rowStep = 5) {
  return Array.from({ length: cols * rows }, (_, i) => ({ x: x + (i % cols) * step, y: y + Math.floor(i / cols) * rowStep }));
}

const PANES = [...windows(28, 28, 2, 4), ...windows(42, 35, 2, 3)];

/**
 * A roof over a skyline, with the sun rising at the peak. The roof says home
 * and property; beneath it stand what we deal in: a residential tower, a
 * low residential block and a commercial block. "Kiran" means a ray of light,
 * hence the sun.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <g strokeWidth="2.4" strokeLinecap="round" className="stroke-marigold-500">
        <path d="M32 6V2.5" />
        <path d="M24.5 8.2 22.6 5.2" />
        <path d="M39.5 8.2 41.4 5.2" />
        <path d="M19 12.6 15.8 11" />
        <path d="M45 12.6 48.2 11" />
      </g>
      <path d="M25 15.5a7 7 0 0 1 14 0z" className="fill-marigold-500" />
      <path
        d="M5 33 32 13l27 20"
        fill="none"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ocean-800"
      />
      <rect x="25" y="24" width="12" height="34" rx="1.2" className="fill-ocean-800" />
      <rect x="13" y="36" width="10" height="22" rx="1.2" className="fill-ocean-600" />
      <rect x="39" y="31" width="12" height="27" rx="1.2" className="fill-ocean-600" />
      <g className="fill-white">
        {PANES.map(({ x, y }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="2.4" height="2.4" />
        ))}
        <rect x="16" y="40" width="4" height="2.4" />
        <rect x="16" y="45" width="4" height="2.4" />
        <path d="M29.2 58v-5a1.8 1.8 0 0 1 3.6 0v5z" />
      </g>
      <path d="M8 58h48" strokeWidth="2.6" strokeLinecap="round" className="stroke-ocean-900" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="group/logo flex items-center gap-2.5">
      <LogoMark className="size-12 shrink-0 transition-transform duration-300 group-hover/logo:-translate-y-0.5 group-hover/logo:scale-105" />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="text-[1.35rem] font-extrabold font-stretch-[82%] tracking-tight text-ocean-900">
          Kiran <span className="font-medium">Real Estate</span>
        </span>
        <span lang="kn" className="mt-1 font-kannada text-[0.7rem] font-medium text-steel">
          {BUSINESS.nameKannada}
        </span>
      </span>
    </span>
  );
}
