import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { products } from "@/content/products";

/** What hangs on the showroom wall right now, on its real photos. */
export function ProductsPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  const shown = products.filter((p) => p.photos.length).slice(0, 4);
  return (
    <section id="markat" aria-labelledby="products-title" className="section-y border-t border-line">
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <h2 id="products-title" className="type-h2 col-span-12 lg:col-span-7">{t.title}</h2>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="type-lead text-muted">{t.sub}</p>
            <Link href={localePath(locale, paths.products)} className="btn btn-dark mt-6">{dict.nav.products}</Link>
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {shown.map((p) => (
            <li key={p.id}>
              <Link href={`${localePath(locale, paths.products)}#${p.id}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                  <Image src={p.photos[0].src} alt={p.photos[0].alt[locale]} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                </div>
                <p className="type-small mt-4 text-muted">{p.brand}</p>
                <h3 className="text-xl font-bold [font-stretch:110%]">{p.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
