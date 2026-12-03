import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { realPhotos } from "@/content/media";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHead } from "@/components/ui/section-head";
import { Reviews } from "@/components/home/reviews";
import { Gallery } from "@/components/home/gallery";
import { Visit } from "@/components/home/visit";
import { Instagram } from "@/components/home/instagram";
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
  const lead = realPhotos.slice(0, 3);
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageHero dict={dict} title={dict.heroes.about.title} sub={dict.heroes.about.sub} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.about }]} media={{ photo: "/photos/shop-front-dusk.webp", alt: dict.heroes.about.alt, position: "center 42%" }} plate={dict.heroes.about.plate.map((it, i) => ({ ...it, href: [site.google.mapsUrl, site.contact.phoneHref, site.google.reviewsUrl, undefined][i] }))} />

      <section aria-label={t.galleryTitle} className="pb-20 md:pb-28">
        <ul className="page-x grid gap-6 md:grid-cols-3">
          {lead.map((p, i) => (
            <li key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
              <Image src={p.src} alt={p.caption[locale]} fill priority={i === 0} sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="story-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="story-title" title={t.storyTitle} />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {t.story.map((p, i) => (
              <li key={p} className="rounded-[var(--radius-md)] border border-line p-8 text-center">
                <span className="type-num mx-auto grid size-11 place-items-center rounded-full border border-ink font-semibold">{i + 1}</span>
                <p className="mt-6 text-lg leading-relaxed">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="numbers-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="numbers-title" title={t.numbersTitle} />
          <ul className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {t.numbers.map((n) => (
              <li key={n.label} className="rounded-[var(--radius-md)] border border-line p-7 text-center">
                <p className="type-num text-[clamp(2.5rem,1.8rem+2.4vw,4rem)] leading-none font-semibold tracking-[-0.02em] [font-stretch:118%]">{n.value}</p>
                <p className="mt-4 text-muted">{n.label}</p>
              </li>
            ))}
          </ul>
          <p className="type-small mt-8 text-center text-muted">
            <a href={site.google.reviewsUrl} className="underline underline-offset-4">Google Maps</a>, 2.12.2026
          </p>
        </div>
      </section>

      <Gallery locale={locale} dict={dict} count={9} link={false} />
      <Reviews locale={locale} dict={dict} />
      <Instagram dict={dict} />
      <Visit dict={dict} />
      <FinalCta locale={locale} dict={dict} source="about" />
    </>
  );
}
