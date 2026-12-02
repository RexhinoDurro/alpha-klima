import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { PageIntro } from "@/components/home/page-intro";
import { ProductList } from "@/components/home/product-list";
import { LnFinish } from "@/components/home/ln-finish";
import { UnitTypes } from "@/components/home/unit-types";
import { Sizing } from "@/components/home/sizing";
import { Rooms } from "@/components/home/rooms";
import { Guide } from "@/components/home/guide";
import { Spaces } from "@/components/home/spaces";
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
      <PageIntro title={dict.pages.products.title} sub={dict.pages.products.sub} />
      <ProductList locale={locale} dict={dict} />
      <Guide dict={dict} />
      <LnFinish dict={dict} />
      <Sizing dict={dict} />
      <Rooms dict={dict} />
      <Spaces locale={locale} dict={dict} />
      <UnitTypes locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="products" />
    </>
  );
}
