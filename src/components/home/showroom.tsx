import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PinIcon } from "@/components/ui/icons";

/**
 * The shop and showroom in their own photos. One large picture of the shop
 * front, the rest in an uneven grid (the one grid break on the page).
 */
export function Showroom({ dict }: { dict: Dictionary }) {
  const t = dict.gallery;
  const [first, ...rest] = t.photos;
  return (
    <section id="showroom" aria-labelledby="showroom-title" className="section-y-sm border-t border-line">
      <div className="page-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="showroom-title" className="type-h2">{t.title}</h2>
            <p className="type-lead mt-4 text-muted">{t.sub}</p>
          </div>
          <a href={site.google.mapsUrl} className="btn btn-line self-start md:self-auto">
            <PinIcon className="size-5" />
            {dict.cta.directions}
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          <figure className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] md:row-span-2 md:aspect-auto">
            <Image src={first.src} alt={first.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </figure>
          {rest.slice(0, 4).map((p) => (
            <figure key={p.src} className="relative aspect-square overflow-hidden rounded-[var(--radius-md)]">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
