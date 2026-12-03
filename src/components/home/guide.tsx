import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";

/** Buying guide: the four questions asked in the shop. Two equal photos, then a 2×2 grid of answers. */
export function Guide({ dict }: { dict: Dictionary }) {
  const t = dict.guide;
  return (
    <section aria-labelledby="guide-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="guide-title" title={t.title} sub={t.sub} />
        <ul data-stagger className="mt-14 grid gap-6 sm:grid-cols-2">
          {t.photos.map((p) => (
            <li key={p.src} className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className="type-small mt-3 text-center text-muted">{t.note}</p>
        <dl className="mx-auto mt-12 grid max-w-[64rem] gap-x-12 sm:grid-cols-2">
          {t.items.map((it) => (
            <div key={it.q} className="border-t border-line py-7">
              <dt className="type-h3">{it.q}</dt>
              <dd className="mt-3 text-muted">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
