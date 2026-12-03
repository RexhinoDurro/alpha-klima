import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { site, whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.contact, title: dict.meta.pageTitles.contact, description: dict.contact.sub });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageHero dict={dict} title={dict.heroes.contact.title} sub={dict.heroes.contact.sub} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.contact }]} media={{ photo: "/photos/stock/outdoor-white-wall.webp", alt: dict.heroes.contact.alt, position: "center 60%" }} plate={dict.heroes.contact.plate.map((it, i) => ({ ...it, href: [site.contact.phoneHref, whatsappLink(dict.cta.whatsappText), site.google.mapsUrl, site.google.reviewsUrl][i] }))} />
      <FinalCta locale={locale} dict={dict} source="contact" />
      <section aria-label={dict.contact.mapTitle} className="page-x pb-20">
        <iframe
          title={dict.contact.mapTitle}
          src={site.google.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[420px] w-full rounded-[var(--radius-md)] border border-line md:h-[520px]"
        />
      </section>
    </>
  );
}
