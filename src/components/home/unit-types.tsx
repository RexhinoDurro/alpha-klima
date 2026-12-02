import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { unitTypes } from "@/content/products";
import { SectionHead } from "@/components/ui/section-head";

/** The six systems on their shop window: 3 x 2 equal cards. */
export function UnitTypes({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  return (
    <section aria-labelledby="types-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="types-title" title={t.typesTitle} sub={t.typesSub} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {unitTypes.map((u) => (
            <li key={u.name.en} className="flex flex-col rounded-[var(--radius-md)] border border-line p-7 text-center">
              <h3 className="type-h3">{u.name[locale]}</h3>
              <p className="mt-3 flex-1 text-muted">{u.text[locale]}</p>
              <p className="type-small mt-5 border-t border-line pt-4"><span className="text-muted">{t.forLabel}: </span>{u.for[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
