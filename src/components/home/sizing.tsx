import type { Dictionary } from "@/i18n/dictionaries";
import { sizing } from "@/content/products";
import { site } from "@/content/site";
import { PhoneIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/** Rough room-size guide in four equal columns, marked as approximate. */
export function Sizing({ dict }: { dict: Dictionary }) {
  const t = dict.pages.products;
  return (
    <section aria-labelledby="sizing-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="sizing-title" title={t.sizingTitle} sub={t.sizingSub} />
        <dl className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {sizing.map((r) => (
            <div key={r.btu} className="rounded-[var(--radius-md)] border border-line p-7 text-center">
              <dt className="type-small text-muted">{t.area}</dt>
              <dd className="type-num mt-1 text-lg">{r.area}</dd>
              <dt className="type-small mt-5 text-muted">{t.power}</dt>
              <dd className="type-num mt-1 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-extrabold [font-stretch:115%]">{r.btu}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 flex justify-center">
          <a href={site.contact.phoneHref} className="btn btn-gold">
            <PhoneIcon className="size-5" />
            {dict.cta.call}
          </a>
        </div>
      </div>
    </section>
  );
}
