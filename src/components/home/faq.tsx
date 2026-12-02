import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import styles from "./faq.module.css";
import { SectionHead } from "@/components/ui/section-head";

/**
 * Questions as a hairline list of native disclosures, the title held in a
 * sticky column on desktop. Works without JavaScript.
 */
export function Faq({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.faq;
  return (
    <section aria-labelledby="faq-title" className="section-y border-t border-line">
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
      <div className="page-x">
        <SectionHead id="faq-title" title={t.title} />
        <div className="mx-auto mt-12 max-w-[52rem] border-t border-line">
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
        <div className="mt-10 flex justify-center">
          <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line">{dict.cta.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}
