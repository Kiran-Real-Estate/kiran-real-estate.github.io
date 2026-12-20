import { PhoneIcon, WhatsAppIcon } from "@/shared/components";
import { LINKS } from "@/shared/config/business";
import { whatsappLink } from "@/shared/utils";

/** Call and WhatsApp always one thumb away on phones, where most visitors arrive. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ocean-800/10 bg-mist/95 p-3 backdrop-blur md:hidden">
      <a
        href={LINKS.call}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-ocean-700 font-semibold text-white"
      >
        <PhoneIcon className="size-5" />
        Call us
      </a>
      <a
        href={whatsappLink("Hi, I found Kiran Real Estate on your website.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-marigold-500 font-semibold text-ocean-950"
      >
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </a>
    </div>
  );
}
