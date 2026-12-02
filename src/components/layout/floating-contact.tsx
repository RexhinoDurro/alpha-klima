import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/** Phone and WhatsApp always one tap away on phones. */
export function FloatingContact({ dict }: { dict: Dictionary }) {
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-2 gap-2 rounded-full bg-bg p-1.5 shadow-float md:hidden">
      <a href={site.contact.phoneHref} className="btn btn-gold !min-h-12 text-[0.95rem]">
        <PhoneIcon className="size-5" />
        {dict.nav.call}
      </a>
      <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line !min-h-12 text-[0.95rem]">
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </a>
    </div>
  );
}
