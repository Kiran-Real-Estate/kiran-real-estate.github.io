import { BUSINESS } from "@/shared/config/business";

type LogoTone = "onLight" | "onDark";

const STRUCTURE_STROKE: Record<LogoTone, string> = {
  onLight: "stroke-canopy-800",
  onDark: "stroke-white",
};

const WORDMARK: Record<LogoTone, string> = {
  onLight: "text-canopy-900",
  onDark: "text-white",
};

const SUBLINE: Record<LogoTone, string> = {
  onLight: "text-moss",
  onDark: "text-canopy-200",
};

/**
 * "Kiran" means a ray of light: the mark is a house gable with marigold rays
 * rising from the roof, over an arched doorway.
 */
export function LogoMark({ tone = "onLight", className = "" }: { tone?: LogoTone; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g className="stroke-marigold-500" strokeWidth="2.6">
          <path d="M24 11V5.5" />
          <path d="M20.6 12.1 17.4 7.6" />
          <path d="M27.4 12.1 30.6 7.6" />
          <path d="M18.4 15 13.2 13.1" />
          <path d="M29.6 15 34.8 13.1" />
        </g>
        <path d="M7.5 32 24 19l16.5 13" className={STRUCTURE_STROKE[tone]} strokeWidth="3.6" />
        <path d="M19.5 42v-5.5a4.5 4.5 0 0 1 9 0V42" className={STRUCTURE_STROKE[tone]} strokeWidth="3.2" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "onLight" }: { tone?: LogoTone }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark tone={tone} className="size-11 shrink-0" />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className={`text-[1.35rem] font-extrabold font-stretch-[82%] tracking-tight ${WORDMARK[tone]}`}>
          Kiran <span className="font-medium">Real Estate</span>
        </span>
        <span lang="kn" className={`mt-1 font-kannada text-[0.7rem] font-medium ${SUBLINE[tone]}`}>
          {BUSINESS.nameKannada}
        </span>
      </span>
    </span>
  );
}
