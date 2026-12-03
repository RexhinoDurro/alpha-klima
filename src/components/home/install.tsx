import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";

/** What a good installation includes, in the order the work is done: two photos, then a numbered sequence. */
export function Install({ dict }: { dict: Dictionary }) {
  const t = dict.install;
  return (
    <section aria-labelledby="install-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="install-title" title={t.title} sub={t.sub} />
        <ul data-stagger className="mt-14 grid gap-6 sm:grid-cols-2">
          {t.photos.map((p) => (
            <li key={p.src} className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className="type-small mt-3 text-center text-muted">{t.note}</p>
        <ol className="mx-auto mt-12 grid max-w-[64rem] gap-x-12 sm:grid-cols-2">
          {t.items.map((it, i) => (
            <li key={it.title} className="flex gap-5 border-t border-line py-6">
              <span className="type-num w-8 shrink-0 text-[1.75rem] leading-none font-semibold text-accent-ink">{i + 1}</span>
              <div>
                <h3 className="type-h3">{it.title}</h3>
                <p className="mt-2 text-muted">{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
