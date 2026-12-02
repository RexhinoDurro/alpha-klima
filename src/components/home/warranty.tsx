import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PhoneIcon } from "@/components/ui/icons";

/**
 * The 5-year warranty, shown on Alpha Klima's own stationery (a mockup rendered
 * from code, labelled as an example). Picture first: the one layout break.
 */
export function Warranty({ dict }: { dict: Dictionary }) {
  const t = dict.warranty;
  return (
    <section id="garancia" aria-labelledby="warranty-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 items-center gap-x-6 gap-y-10">
        <figure className="reveal col-span-12 lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
            <Image src="/mockups/mock-warranty.webp" alt={t.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="type-small mt-3 text-muted">{t.caption}</figcaption>
        </figure>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <h2 id="warranty-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mt-6 text-muted">{t.sub}</p>
          <a href={site.contact.phoneHref} className="btn btn-gold mt-8">
            <PhoneIcon className="size-5" />
            {dict.cta.call}
          </a>
        </div>
      </div>
    </section>
  );
}
