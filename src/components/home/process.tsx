import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/** What happens after the first message. A real sequence, so the steps are numbered. */
export function Process({ dict }: { dict: Dictionary }) {
  const t = dict.process;
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="process-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mt-6 text-muted">{t.sub}</p>
          <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-dark mt-8">
            <WhatsAppIcon className="size-5" />
            {dict.cta.whatsapp}
          </a>
        </div>

        <figure className="col-span-12 sm:col-span-6 lg:col-span-3 lg:col-start-6">
          <div className="relative aspect-[12/11] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
            <Image src="/mockups/mock-phone-quote.webp" alt={t.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="type-small mt-3 text-muted">{t.caption}</figcaption>
        </figure>

        <ol className="col-span-12 sm:col-span-6 lg:col-span-4 lg:col-start-9">
          {t.steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2.25rem_1fr] border-t border-line py-5 first:border-t-0 first:pt-0">
              <span className="type-num pt-1 text-sm font-semibold text-accent-ink">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold [font-stretch:108%]">{step.title}</h3>
                <p className="mt-1 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
