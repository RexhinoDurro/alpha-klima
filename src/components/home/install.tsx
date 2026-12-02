import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";
import { CheckIcon } from "@/components/ui/icons";

/** What a good installation includes: two equal photos and a 3×2 checklist. */
export function Install({ dict }: { dict: Dictionary }) {
  const t = dict.install;
  return (
    <section aria-labelledby="install-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="install-title" title={t.title} sub={t.sub} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {t.photos.map((p) => (
            <li key={p.src} className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className="type-small mt-3 text-center text-muted">{t.note}</p>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((it) => (
            <li key={it.title} className="flex flex-col items-center bg-bg px-6 py-9 text-center">
              <span className="grid size-11 place-items-center rounded-full border border-line text-accent-ink"><CheckIcon className="size-5" /></span>
              <h3 className="type-h3 mt-5">{it.title}</h3>
              <p className="mt-2 max-w-[30ch] text-muted">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
