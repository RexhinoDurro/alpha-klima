import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { ProductList } from "@/components/home/product-list";
import { LnFinish } from "@/components/home/ln-finish";
import { UnitTypes } from "@/components/home/unit-types";
import { Rooms } from "@/components/home/rooms";
import { Guide } from "@/components/home/guide";
import { Spaces } from "@/components/home/spaces";
import { Sizer } from "@/components/home/sizer";
import { Compare } from "@/components/home/compare";
import { Noise } from "@/components/home/noise";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.products, title: dict.meta.pageTitles.products, description: dict.pages.products.sub });
}

export default async function ProductsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <>
      <PageHero dict={dict} title={dict.heroes.products.title} sub={dict.heroes.products.sub} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.products }]} media={{ photo: "/photos/stock/bedroom-dark-unit.webp", alt: dict.heroes.products.alt, position: "center 35%" }} plate={dict.heroes.products.plate} />
      <ProductList locale={locale} dict={dict} />
      <Sizer locale={locale} dict={dict} />
      <Compare dict={dict} />
      <LnFinish dict={dict} />
      <Noise dict={dict} />
      <Guide dict={dict} />
      <Rooms dict={dict} />
      <Spaces locale={locale} dict={dict} />
      <UnitTypes locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="products" />
    </>
  );
}
