import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/home/hero";
import { LnFinish } from "@/components/home/ln-finish";
import { Visit } from "@/components/home/visit";
import { BrandStrip } from "@/components/home/brand-strip";
import { Needs } from "@/components/home/needs";
import { Why } from "@/components/home/why";
import { Process } from "@/components/home/process";
import { Gallery } from "@/components/home/gallery";
import { Reviews } from "@/components/home/reviews";
import { Faq } from "@/components/home/faq";
import { Sizer } from "@/components/home/sizer";
import { FinalCta } from "@/components/home/final-cta";
import { Facts } from "@/components/home/facts";
import { Spaces } from "@/components/home/spaces";
import { Care } from "@/components/home/care";
import { Instagram } from "@/components/home/instagram";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, title: dict.meta.siteTitle, description: dict.meta.description, absoluteTitle: true });
}

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <Hero dict={dict} />
      <BrandStrip dict={dict} />
      <Facts dict={dict} />
      <Needs locale={locale} dict={dict} />
      <Sizer locale={locale} dict={dict} />
      <Why dict={dict} />
      <LnFinish dict={dict} />
      <Spaces locale={locale} dict={dict} />
      <Process dict={dict} />
      <Care locale={locale} dict={dict} />
      <Reviews locale={locale} dict={dict} />
      <Gallery locale={locale} dict={dict} />
      <Visit dict={dict} />
      <Instagram dict={dict} />
      <Faq locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} />
    </>
  );
}
