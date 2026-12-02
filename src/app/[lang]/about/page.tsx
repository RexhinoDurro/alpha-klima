import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { realPhotos } from "@/content/media";
import { JsonLd } from "@/components/ui/json-ld";
import { PageIntro } from "@/components/home/page-intro";
import { Reviews } from "@/components/home/reviews";
import { Visit } from "@/components/home/visit";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.about, title: dict.meta.pageTitles.about, description: dict.pages.about.sub });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.pages.about;
  const [a, b, c, ...rest] = realPhotos;
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageIntro title={t.title} sub={t.sub} />

      {/* Three real photos, uneven: the shop, the showroom wall, an installation. */}
      <section aria-label={t.galleryTitle} className="pb-16 lg:pb-24">
        <div className="page-x grid grid-cols-12 gap-3 md:gap-4">
          {[a, b, c].map((p, i) => (
            <figure key={p.src} className={`relative overflow-hidden rounded-[var(--radius-md)] bg-surface-2 ${i === 0 ? "col-span-12 aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto" : "col-span-6 aspect-[4/5] md:col-span-5 md:aspect-[16/11]"}`}>
              <Image src={p.src} alt={p.caption[locale]} fill priority={i === 0} sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 50vw"} className="object-cover" />
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="story-title" className="section-y border-t border-line">
        <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
          <h2 id="story-title" className="type-h2 col-span-12 lg:col-span-4">{t.storyTitle}</h2>
          <ol className="col-span-12 lg:col-span-7 lg:col-start-6">
            {t.story.map((p) => (
              <li key={p} className="type-statement border-t border-line py-8 first:border-t-0 first:pt-0">{p}</li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="numbers-title" className="section-y-sm border-t border-line">
        <div className="page-x">
          <h2 id="numbers-title" className="sr-only">{t.numbersTitle}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {t.numbers.map((n) => (
              <li key={n.label} className="border-t-2 border-ink pt-5">
                <p className="type-h2 type-num">{n.value}</p>
                <p className="mt-3 text-muted">{n.label}</p>
              </li>
            ))}
          </ul>
          <p className="type-small mt-8 text-muted">
            <a href={site.google.reviewsUrl} className="underline underline-offset-4">Google</a>, 2.12.2026
          </p>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="section-y-sm border-t border-line">
        <div className="page-x">
          <h2 id="gallery-title" className="type-h2">{t.galleryTitle}</h2>
          <ul className="mt-10 columns-2 gap-3 md:columns-3 md:gap-4">
            {rest.map((p) => (
              <li key={p.src} className="mb-3 break-inside-avoid md:mb-4">
                <figure>
                  <Image src={p.src} alt={p.caption[locale]} width={800} height={1000} sizes="(min-width: 768px) 33vw, 50vw" className="h-auto w-full rounded-[var(--radius-md)] bg-surface-2" />
                  <figcaption className="type-small mt-2 text-muted">{p.caption[locale]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews dict={dict} />
      <Visit dict={dict} />
      <FinalCta locale={locale} dict={dict} source="about" />
    </>
  );
}
