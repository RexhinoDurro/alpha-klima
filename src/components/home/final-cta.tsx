import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { QuoteForm } from "@/components/forms/quote-form";
import { SectionHead } from "@/components/ui/section-head";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";

/** Closes every page: centered header, then two equal columns (direct lines | form). */
export function FinalCta({ locale, dict, source = "home" }: { locale: Locale; dict: Dictionary; source?: string }) {
  const t = dict.contact;
  const lines = [
    { icon: PhoneIcon, label: t.phone, value: site.contact.phoneDisplay, href: site.contact.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.contact.phoneDisplay, href: whatsappLink(dict.cta.whatsappText) },
    { icon: PinIcon, label: t.address, value: `${site.address.street}, ${site.address.city}`, href: site.google.mapsUrl },
    { icon: ClockIcon, label: t.hours, value: t.hoursValue, href: null },
  ];
  return (
    <section id="oferta" aria-labelledby="final-cta-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="final-cta-title" title={t.title} sub={t.sub} />
        <div data-stagger className="mt-14 grid gap-6 lg:grid-cols-2">
          <ul className="flex flex-col justify-between gap-2 rounded-[var(--radius-md)] border border-line p-6 sm:p-8">
            {lines.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 border-b border-line py-5 last:border-b-0">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line"><Icon className="size-5" /></span>
                <div>
                  <p className="type-small text-muted">{label}</p>
                  {href ? <a href={href} className="inline-flex min-h-11 items-center text-lg font-semibold hover:underline">{value}</a> : <p className="text-lg font-semibold">{value}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div className="rounded-[var(--radius-md)] border border-line p-6 sm:p-8">
            <QuoteForm locale={locale} dict={dict} source={source} />
          </div>
        </div>
      </div>
    </section>
  );
}
