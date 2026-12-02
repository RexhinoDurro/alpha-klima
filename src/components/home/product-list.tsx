import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { products } from "@/content/products";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Every model, each on its own showroom photos. Rows alternate picture side. */
export function ProductList({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  return (
    <section aria-labelledby="models-title" className="section-y-sm">
      <div className="page-x">
        <h2 id="models-title" className="sr-only">{t.brandsTitle}</h2>
        <ul>
          {products.map((p, i) => (
            <li key={p.id} id={p.id} className="grid scroll-mt-32 grid-cols-12 items-center gap-x-6 gap-y-8 border-t border-line py-12 first:border-t-0 first:pt-0 md:py-16">
              {p.photos.length ? (
                <div className={`col-span-12 grid gap-3 lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""} ${p.photos.length > 1 ? "grid-cols-[2fr_1fr]" : ""}`}>
                  <div className={`relative overflow-hidden rounded-[var(--radius-md)] bg-surface-2 ${p.photos.length > 1 ? "row-span-2 aspect-[4/5]" : "aspect-[16/10]"}`}>
                    <Image src={p.photos[0].src} alt={p.photos[0].alt[locale]} fill sizes="(min-width: 1024px) 40vw, 66vw" className="object-cover" />
                  </div>
                  {p.photos.slice(1, 3).map((ph) => (
                    <div key={ph.src} className="relative overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                      <Image src={ph.src} alt={ph.alt[locale]} fill sizes="(min-width: 1024px) 20vw, 33vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              ) : null}
              <div className={`col-span-12 ${p.photos.length ? `lg:col-span-4 ${i % 2 ? "lg:order-1" : "lg:col-start-9"}` : "lg:col-span-7"}`}>
                <p className="type-small text-muted">{p.brand}</p>
                <h3 className="type-h2 mt-2">{p.name}</h3>
                <p className="type-lead mt-5 text-muted">{p.text[locale]}</p>
                {!p.photos.length && <p className="mt-3 text-muted">{t.noPhoto}</p>}
                <a href={whatsappLink(`${dict.cta.whatsappText} ${p.brand} ${p.name}.`)} className="btn btn-dark mt-8">
                  <WhatsAppIcon className="size-5" />
                  {t.ask}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
