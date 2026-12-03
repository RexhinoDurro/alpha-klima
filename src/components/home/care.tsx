import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { SectionHead } from "@/components/ui/section-head";

/** Maintenance calendar: when to clean, what it looks like when you don't, and the warning signs. Two equal columns. */
export function Care({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.care;
  return (
    <section aria-labelledby="care-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="care-title" title={t.title} sub={t.sub} />
        <div data-stagger className="mt-14 grid gap-6 lg:grid-cols-2">
          <figure className="flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2 lg:aspect-auto lg:flex-1">
              <Image src={t.photo} alt={t.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="type-small mt-3 text-center text-muted">{t.caption}</figcaption>
          </figure>
          <div className="flex flex-col rounded-[var(--radius-md)] border border-line p-6 sm:p-10">
            <ol className="grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line">
              {t.seasons.map((s) => (
                <li key={s.title} className="bg-bg p-6">
                  <h3 className="type-h3">{s.title}</h3>
                  <p className="mt-3 text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <h3 className="type-label mt-10">{t.signsTitle}</h3>
            <ul className="mt-4 flex-1 divide-y divide-line border-y border-line">
              {t.signs.map((s) => (
                <li key={s} className="py-4">{s}</li>
              ))}
            </ul>
            <Link href={localePath(locale, paths.service("pastrim"))} className="btn btn-dark mt-8 self-center">{t.action}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
