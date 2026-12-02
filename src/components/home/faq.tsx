import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import styles from "./faq.module.css";

/**
 * Questions as a hairline list of native disclosures, the title held in a
 * sticky column on desktop. Works without JavaScript.
 */
export function Faq({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.faq;
  return (
    <section aria-labelledby="faq-title" className="section-y-sm border-t border-line">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: localeTags[locale].html,
          mainEntity: t.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <div className="page-x grid grid-cols-12 gap-x-4 md:gap-x-6">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <h2 id="faq-title" className="type-h2 max-w-[12ch]">{t.title}</h2>
            <a href={whatsappLink(dict.cta.whatsappText)} className="mt-8 inline-block text-lg font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-2">
              {dict.cta.whatsapp}
            </a>
          </div>
        </div>
        <div className="col-span-12 mt-12 border-t border-line md:mt-16 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {t.items.map((item) => (
            <details key={item.q} className={`faq ${styles.item}`}>
              <summary className={`type-h3 ${styles.summary}`}>
                <span className={styles.question}>{item.q}</span>
                <span aria-hidden="true" className={styles.plus}>
                  <span className={styles.bar} />
                  <span className={styles.bar} />
                </span>
              </summary>
              <div className={styles.answer}>
                <p className="type-lead max-w-[60ch] text-muted">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
