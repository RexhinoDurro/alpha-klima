import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { products } from "@/content/products";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/** Every model as an equal card on its showroom photo; models without a photo sit centered below. */
export function ProductList({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  const withPhoto = products.filter((p) => p.photos.length);
  const without = products.filter((p) => !p.photos.length);
  return (
    <section aria-labelledby="models-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="models-title" title={t.brandsTitle} />
        <ul data-stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {withPhoto.map((p) => (
            <li key={p.id} id={p.id} className="flex scroll-mt-32 flex-col rounded-[var(--radius-md)] border border-line p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-md)-6px)] bg-surface-2">
                <Image src={p.photos[0].src} alt={p.photos[0].alt[locale]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col items-center px-4 pt-7 pb-5 text-center">
                <p className="type-small text-muted">{p.brand}</p>
                <h3 className="type-h2 mt-1">{p.name}</h3>
                <p className="mt-4 max-w-[46ch] flex-1 text-muted">{p.text[locale]}</p>
                <a href={whatsappLink(`${dict.cta.whatsappText} ${p.brand} ${p.name}.`)} className="btn btn-dark mt-7">
                  <WhatsAppIcon className="size-5" />
                  {t.ask}
                </a>
              </div>
            </li>
          ))}
        </ul>
        {without.map((p) => (
          <div key={p.id} id={p.id} className="mx-auto mt-6 max-w-[40rem] scroll-mt-32 rounded-[var(--radius-md)] border border-line p-8 text-center">
            <p className="type-small text-muted">{p.brand}</p>
            <h3 className="type-h2 mt-1">{p.name}</h3>
            <p className="mx-auto mt-4 max-w-[46ch] text-muted">{p.text[locale]} {t.noPhoto}</p>
            <a href={whatsappLink(`${dict.cta.whatsappText} ${p.brand} ${p.name}.`)} className="btn btn-dark mt-7">
              <WhatsAppIcon className="size-5" />
              {t.ask}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
