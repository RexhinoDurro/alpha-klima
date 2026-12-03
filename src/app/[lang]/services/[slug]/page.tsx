import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localeTags, locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { getService, services, serviceSlugs } from "@/content/services";
import { videos } from "@/content/media";
import { absoluteUrl, site, whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { VideoFrame } from "@/components/ui/video-frame";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { FinalCta } from "@/components/home/final-cta";
import { SectionHead } from "@/components/ui/section-head";
import styles from "@/components/home/faq.module.css";
import { Install } from "@/components/home/install";
import { Care } from "@/components/home/care";
import { Year } from "@/components/home/year";

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const svc = getService(slug);
  if (!svc) return {};
  return pageMetadata({ locale, path: paths.service(slug), title: svc.seoTitle[locale], description: svc.intro[locale] });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const svc = getService(slug);
  if (!svc) notFound();
  const t = dict.pages.service;
  const others = services.filter((s) => s.slug !== svc.slug);
  const video = svc.video ? videos[svc.video] : null;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: svc.title[locale],
              description: svc.intro[locale],
              areaServed: { "@type": "Country", name: "Albania" },
              provider: { "@id": absoluteUrl("/#business"), "@type": "HVACBusiness", name: site.name, telephone: site.contact.phoneDisplay },
              url: absoluteUrl(localePath(locale, paths.service(svc.slug))),
              inLanguage: localeTags[locale].html,
            },
            {
              "@type": "FAQPage",
              mainEntity: svc.faqs.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: site.name, item: absoluteUrl(localePath(locale)) },
                { "@type": "ListItem", position: 2, name: t.breadcrumb, item: absoluteUrl(localePath(locale, paths.services)) },
                { "@type": "ListItem", position: 3, name: svc.title[locale] },
              ],
            },
          ],
        }}
      />

      {/* Intro on the axis: breadcrumb, title, sentence, actions, then the real photo. */}
      <section aria-labelledby="page-title" className="pt-10 pb-20 md:pt-16 md:pb-28">
        <div className="page-x">
          <nav aria-label="Breadcrumb" className="type-small text-muted">
            <ol className="flex flex-wrap items-center justify-center gap-x-1">
              <li><Link href={localePath(locale)} className="inline-flex min-h-11 items-center px-1 hover:text-ink hover:underline">{dict.nav.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={localePath(locale, paths.services)} className="inline-flex min-h-11 items-center px-1 hover:text-ink hover:underline">{t.breadcrumb}</Link></li>
              <li aria-hidden="true">/</li>
              <li><span aria-current="page" className="px-1 text-ink">{svc.title[locale]}</span></li>
            </ol>
          </nav>
          <div className="mx-auto mt-8 max-w-[52rem] text-center">
            <h1 id="page-title" className="type-h1">{svc.seoTitle[locale]}</h1>
            <p className="type-lead mx-auto mt-6 max-w-[56ch] text-muted">{svc.intro[locale]}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.contact.phoneHref} className="btn btn-gold">
                <PhoneIcon className="size-5" />
                {dict.cta.call}
              </a>
              <a href={whatsappLink(`${dict.cta.whatsappText} (${svc.title[locale]})`)} className="btn btn-line">
                <WhatsAppIcon className="size-5" />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="relative mx-auto mt-14 aspect-[4/3] max-w-[64rem] overflow-hidden rounded-[var(--radius-md)] bg-surface-2 sm:aspect-[16/9]">
            <Image src={svc.photo} alt={svc.photoAlt[locale]} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* What is included and when you need it: two equal columns. */}
      <section aria-labelledby="includes-title" className="section-y border-t border-line">
        <div className="page-x grid gap-6 lg:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-line p-7 sm:p-10">
            <h2 id="includes-title" className="type-h3 text-center">{t.includes}</h2>
            <ol className="mt-8 border-t border-line">
              {svc.includes[locale].map((item, i) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-4 text-lg last:border-b-0">
                  <span className="type-num font-semibold text-accent-ink">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[var(--radius-md)] border border-line p-7 sm:p-10">
            <h2 className="type-h3 text-center">{svc.signs.title[locale]}</h2>
            <ul className="mt-8 border-t border-line">
              {svc.signs.items[locale].map((item) => (
                <li key={item} className="border-b border-line py-4 text-lg last:border-b-0">{item}</li>
              ))}
            </ul>
          </div>
        </div>
        {video ? (
          <div className="page-x mt-6">
            <VideoFrame video={video} label={svc.photoAlt[locale]} pauseLabel={dict.video.pause} playLabel={dict.video.play} className="mx-auto aspect-[16/9] max-w-[64rem] rounded-[var(--radius-md)]" />
          </div>
        ) : null}
      </section>

      {svc.gallery.length ? (
        <section aria-label={t.photos} className="section-y border-t border-line">
          <ul className="page-x flex flex-wrap justify-center gap-6">
            {svc.gallery.map((g) => (
              <li key={g.src} className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-surface-2 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <Image src={g.src} alt={g.alt[locale]} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
          {svc.gallery.some((g) => g.src.includes("/stock/")) ? (
            <p className="page-x type-small mt-6 text-center text-muted">{t.stockNote}</p>
          ) : null}
        </section>
      ) : null}

      {svc.slug === "shitje-montim" ? <Install dict={dict} /> : null}
      {svc.slug === "pastrim" ? <><Care locale={locale} dict={dict} /><Year locale={locale} dict={dict} /></> : null}

      {/* Service FAQ */}
      <section aria-labelledby="svc-faq-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="svc-faq-title" title={t.faq} />
          <div className="mx-auto mt-12 max-w-[52rem] border-t border-line">
            {svc.faqs.map((f) => (
              <details key={f.q.en} className={`faq ${styles.item}`}>
                <summary className={`type-h3 ${styles.summary}`}>
                  <span className={styles.question}>{f.q[locale]}</span>
                  <span aria-hidden="true" className={styles.plus}><span className={styles.bar} /><span className={styles.bar} /></span>
                </summary>
                <div className={styles.answer}><p className="type-lead max-w-[60ch] text-muted">{f.a[locale]}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="others-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="others-title" title={t.others} />
          <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={localePath(locale, paths.service(o.slug))} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                    <Image src={o.photo} alt={o.photoAlt[locale]} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                  </div>
                  <p className="mt-4 text-center font-semibold [font-stretch:108%] group-hover:underline">{o.title[locale]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta locale={locale} dict={dict} source={`service-${svc.slug}`} />
    </>
  );
}
