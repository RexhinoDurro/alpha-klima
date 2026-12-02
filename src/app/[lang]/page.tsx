import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/home/hero";
import { Warranty } from "@/components/home/warranty";
import { LocalNav } from "@/components/home/local-nav";
import { LnFinish } from "@/components/home/ln-finish";
import { Rooms } from "@/components/home/rooms";
import { ServiceCards } from "@/components/home/service-cards";
import { PhotoRail } from "@/components/home/photo-rail";
import { ProductsPreview } from "@/components/home/products-preview";
import { Visit } from "@/components/home/visit";
import { Reviews } from "@/components/home/reviews";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";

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
      <LocalNav dict={dict} />
      <PhotoRail locale={locale} dict={dict} />
      <ServiceCards locale={locale} dict={dict} />
      <LnFinish dict={dict} />
      <ProductsPreview locale={locale} dict={dict} />
      <Rooms dict={dict} />
      <Warranty dict={dict} />
      <Reviews dict={dict} />
      <Visit dict={dict} />
      <Faq locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} />
    </>
  );
}
