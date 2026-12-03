import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";
import { hrefFor } from "@/components/home/needs";

/** Three spaces, three equal photos, centered text under each: answers "is this for my kind of place?" */
export function Spaces({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.spaces;
  return (
    <section aria-labelledby="spaces-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="spaces-title" title={t.title} sub={t.sub} />
        <ul data-stagger className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {t.items.map((s) => (
            <li key={s.title} className="flex flex-col items-center text-center">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="type-h3 mt-7">{s.title}</h3>
              <p className="mt-3 max-w-[34ch] flex-1 text-muted">{s.text}</p>
              <Link href={hrefFor(locale, s.href)} className="mt-5 inline-flex min-h-11 items-center font-medium underline decoration-1 underline-offset-[6px] hover:decoration-2">{s.action}</Link>
            </li>
          ))}
        </ul>
        <p className="type-small mt-10 text-center text-muted">{t.note}</p>
      </div>
    </section>
  );
}
