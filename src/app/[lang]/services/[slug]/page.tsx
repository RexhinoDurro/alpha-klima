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
import styles from "@/components/home/faq.module.css";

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

      {/* Intro: the promise on the left, the real photo on the right. */}
      <section aria-labelledby="page-title" className="pt-8 pb-16 md:pt-12 lg:pb-24">
        <div className="page-x">
          <nav aria-label="Breadcrumb" className="type-small text-muted">
            <Link href={localePath(locale, paths.services)} className="hover:text-ink hover:underline">{t.breadcrumb}</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-ink">{svc.title[locale]}</span>
          </nav>
          <div className="mt-8 grid grid-cols-12 items-end gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-6">
              <h1 id="page-title" className="type-h1 lg:text-[clamp(2.5rem,1rem+3.4vw,4.25rem)]">{svc.seoTitle[locale]}</h1>
              <p className="type-lead mt-8 max-w-[46ch] text-muted">{svc.intro[locale]}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
            <div className="relative col-span-12 aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2 lg:col-span-6">
              <Image src={svc.photo} alt={svc.photoAlt[locale]} fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* What is included + when you need it. */}
      <section aria-labelledby="includes-title" className="section-y border-t border-line">
        <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="includes-title" className="type-h2">{t.includes}</h2>
            <ol className="mt-10 border-t border-line">
              {svc.includes[locale].map((item, i) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-4 text-lg">
                  <span className="type-num font-semibold text-accent-ink">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 className="type-h3">{svc.signs.title[locale]}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {svc.signs.items[locale].map((item) => (
                <li key={item} className="rounded-[var(--radius-sm)] border border-line p-5">{item}</li>
              ))}
            </ul>
            {video ? (
              <VideoFrame video={video} label={svc.photoAlt[locale]} pauseLabel={dict.video.pause} playLabel={dict.video.play} className="mt-8 aspect-[16/9] rounded-[var(--radius-md)]" />
            ) : null}
          </div>
        </div>
      </section>

      {svc.gallery.length ? (
        <section aria-label={t.photos} className="section-y-sm border-t border-line">
          <ul className="page-x grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {svc.gallery.map((g) => (
              <li key={g.src} className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                <Image src={g.src} alt={g.alt[locale]} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Service FAQ */}
      <section aria-labelledby="svc-faq-title" className="section-y-sm border-t border-line">
        <div className="page-x grid grid-cols-12 gap-x-6">
          <h2 id="svc-faq-title" className="type-h2 col-span-12 max-w-[14ch] lg:col-span-5">{t.faq}</h2>
          <div className="col-span-12 mt-10 border-t border-line lg:col-span-7 lg:col-start-6 lg:mt-0">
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
      <section aria-labelledby="others-title" className="section-y-sm border-t border-line">
        <div className="page-x">
          <h2 id="others-title" className="type-h3">{t.others}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={localePath(locale, paths.service(o.slug))} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                    <Image src={o.photo} alt={o.photoAlt[locale]} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                  </div>
                  <p className="mt-3 font-bold [font-stretch:108%] group-hover:underline">{o.title[locale]}</p>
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
