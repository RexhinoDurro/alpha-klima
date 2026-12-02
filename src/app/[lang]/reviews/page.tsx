import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { site } from "@/content/site";
import { reviews } from "@/content/reviews";
import { SectionHead } from "@/components/ui/section-head";
import { ReviewCard, Stars } from "@/components/home/reviews";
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
      <section aria-labelledby="page-title" className="pt-14 pb-14 md:pt-24 md:pb-20">
        <div className="page-x">
          <SectionHead id="page-title" as="h1" title={t.title} sub={t.pageSub}>
            <div className="mt-10 flex flex-col items-center">
              <span className="type-num text-[clamp(4rem,2.5rem+5vw,7rem)] leading-none font-extrabold tracking-[-0.05em] [font-stretch:118%]">{site.google.rating}</span>
              <span className="mt-4"><Stars size="size-6" /></span>
              <p className="mt-3 text-muted">{t.sub}</p>
              <a href={site.google.reviewsUrl} className="btn btn-line mt-7">{t.all}</a>
            </div>
          </SectionHead>
        </div>
      </section>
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
