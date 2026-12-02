import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { unitTypes } from "@/content/products";

/** The systems on their shop window, explained in one line each. */
export function UnitTypes({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  return (
    <section aria-labelledby="types-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="types-title" className="type-h2">{t.typesTitle}</h2>
          <p className="type-lead mt-6 text-muted">{t.typesSub}</p>
        </div>
        <ul className="col-span-12 grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {unitTypes.map((u) => (
            <li key={u.name.en} className="border-t border-line py-6">
              <h3 className="text-xl font-bold [font-stretch:110%]">{u.name[locale]}</h3>
              <p className="mt-2 text-muted">{u.text[locale]}</p>
              <p className="type-small mt-3"><span className="text-muted">{t.forLabel}: </span>{u.for[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
