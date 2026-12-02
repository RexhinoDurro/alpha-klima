import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { QuoteForm } from "@/components/forms/quote-form";

/** Closes every page: the direct lines on the left, the quote form on the right. No band, hairline only. */
export function FinalCta({ locale, dict, source = "home" }: { locale: Locale; dict: Dictionary; source?: string }) {
  const t = dict.contact;
  const lines = [
    { label: t.phone, value: site.contact.phoneDisplay, href: site.contact.phoneHref },
    { label: "WhatsApp", value: site.contact.phoneDisplay, href: whatsappLink(dict.cta.whatsappText) },
    { label: t.address, value: `${site.address.street}, ${site.address.city}`, href: site.google.mapsUrl },
    { label: t.hours, value: t.hoursValue, href: null },
  ];

  return (
    <section id="oferta" aria-labelledby="final-cta-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 items-start gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <h2 id="final-cta-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mt-6 max-w-[38ch] text-muted">{t.sub}</p>
          <dl className="mt-10 border-t border-line">
            {lines.map((l) => (
              <div key={l.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-4">
                <dt className="text-muted">{l.label}</dt>
                <dd className="font-semibold">
                  {l.href ? <a href={l.href} className="hover:underline">{l.value}</a> : l.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="col-span-12 rounded-[var(--radius-md)] border border-line p-5 sm:p-8 lg:col-span-6 lg:col-start-7">
          <QuoteForm locale={locale} dict={dict} source={source} />
        </div>
      </div>
    </section>
  );
}
