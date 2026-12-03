import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { site } from "@/content/site";
import { reviews } from "@/content/reviews";
import { ReviewCard } from "@/components/home/reviews";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.reviews, title: dict.meta.pageTitles.reviews, description: dict.reviews.pageSub });
}

export default async function ReviewsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.reviews;
  return (
    <>
      <PageHero
        dict={dict}
        title={dict.heroes.reviews.title}
        sub={dict.heroes.reviews.sub}
        crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.reviews }]}
        media={{ video: "places", alt: dict.heroes.reviews.alt }}
        plate={dict.heroes.reviews.plate.map((it, i) => ({ ...it, href: i === 3 ? site.google.reviewsUrl : undefined }))}
      />
      <section aria-label={t.title} className="section-y border-t border-line">
        <ul className="page-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard key={r.name} r={r} source={t.source} />
          ))}
        </ul>
      </section>
      <FinalCta locale={locale} dict={dict} source="reviews" />
    </>
  );
}
