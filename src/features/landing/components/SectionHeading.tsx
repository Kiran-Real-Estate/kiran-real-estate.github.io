import type { ReactNode } from "react";

type Tone = "light" | "dark";

const TITLE: Record<Tone, string> = { light: "text-canopy-900", dark: "text-white" };
const INTRO: Record<Tone, string> = { light: "text-moss", dark: "text-canopy-200" };

export function SectionHeading({
  id,
  title,
  intro,
  tone = "light",
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className={`text-[2.6rem] leading-[0.95] font-extrabold font-stretch-[80%] tracking-[-0.01em] sm:text-[3.4rem] ${TITLE[tone]}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${INTRO[tone]}`}>{intro}</p>}
    </div>
  );
}
