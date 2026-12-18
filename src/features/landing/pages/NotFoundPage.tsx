import { ButtonLink, LogoMark, PhoneIcon } from "@/shared/components";
import { BUSINESS, LINKS } from "@/shared/config/business";
import { SITE_BASE } from "@/shared/config/site";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-5 py-32 text-center">
      <LogoMark className="size-20" />
      <h1 className="mt-8 text-5xl font-extrabold font-stretch-[80%] text-canopy-900">This page isn't here</h1>
      <p className="mt-4 text-lg text-moss">
        The link may be old. Head back to the home page, or call Kiran directly.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={SITE_BASE} variant="canopy">
          Go to the home page
        </ButtonLink>
        <ButtonLink href={LINKS.call} variant="outlineDark" icon={<PhoneIcon className="size-5" />}>
          {BUSINESS.phoneDisplay}
        </ButtonLink>
      </div>
    </section>
  );
}
