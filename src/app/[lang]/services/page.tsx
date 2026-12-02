import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { PageIntro } from "@/components/home/page-intro";
import { Services } from "@/components/home/services";
import { Brands } from "@/components/home/brands";
import { Warranty } from "@/components/home/warranty";
import { Process } from "@/components/home/process";
import { Faq } from "@/components/home/faq";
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
      <PageIntro title={dict.meta.pageTitles.services} sub={dict.services.sub} />
      <Services locale={locale} dict={dict} showMore={false} />
      <Brands dict={dict} />
      <Warranty dict={dict} />
      <Process dict={dict} />
      <Faq locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="services" />
    </>
  );
}
