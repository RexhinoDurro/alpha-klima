import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { ServiceCards } from "@/components/home/service-cards";
import { UnitTypes } from "@/components/home/unit-types";
import { Process } from "@/components/home/process";
import { Warranty } from "@/components/home/warranty";
import { Faq } from "@/components/home/faq";
import { Install } from "@/components/home/install";
import { Year } from "@/components/home/year";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.services, title: dict.meta.pageTitles.services, description: dict.services.sub });
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <>
      <PageHero dict={dict} title={dict.heroes.services.title} sub={dict.heroes.services.sub} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.services }]} media={{ video: "commercial", alt: dict.heroes.services.alt }} plate={dict.heroes.services.plate} />
      <ServiceCards locale={locale} dict={dict} withHeading={false} />
      <UnitTypes locale={locale} dict={dict} />
      <Install dict={dict} />
      <Process dict={dict} />
      <Year locale={locale} dict={dict} />
      <Warranty dict={dict} />
      <Faq locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="services" />
    </>
  );
}
