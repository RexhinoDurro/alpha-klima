import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { PageIntro } from "@/components/home/page-intro";
import { FinalCta } from "@/components/home/final-cta";
import { Showroom } from "@/components/home/showroom";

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
      <PageIntro title={dict.contact.title} sub={dict.contact.sub} />
      <FinalCta locale={locale} dict={dict} source="contact" />
      <section aria-label={dict.contact.mapTitle} className="page-x">
        <iframe
          title={dict.contact.mapTitle}
          src={site.google.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[420px] w-full rounded-[var(--radius-md)] border border-line md:h-[520px]"
        />
      </section>
      <Showroom dict={dict} />
    </>
  );
}
