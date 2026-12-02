import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PhoneIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/** The 5-year warranty on Alpha Klima stationery (a mockup, labelled as an example), centered. */
export function Warranty({ dict }: { dict: Dictionary }) {
  const t = dict.warranty;
  return (
    <section id="garancia" aria-labelledby="warranty-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="warranty-title" title={t.title} sub={t.sub} />
        <figure className="mx-auto mt-14 max-w-[64rem]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
            <Image src="/mockups/mock-warranty.webp" alt={t.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
          </div>
          <figcaption className="type-small mt-3 text-center text-muted">{t.caption}</figcaption>
        </figure>
        <div className="mt-10 flex justify-center">
          <a href={site.contact.phoneHref} className="btn btn-gold">
            <PhoneIcon className="size-5" />
            {dict.cta.call}
          </a>
        </div>
      </div>
    </section>
  );
}
