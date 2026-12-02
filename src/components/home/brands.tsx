import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PinIcon } from "@/components/ui/icons";

/** The brands, each shown on the showroom wall. Where we install closes the section. */
export function Brands({ dict }: { dict: Dictionary }) {
  const t = dict.brands;
  return (
    <section id="markat" aria-labelledby="brands-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="brands-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mt-6 text-muted">{t.sub}</p>
          <a href={site.google.mapsUrl} className="btn btn-line mt-8">
            <PinIcon className="size-5" />
            {dict.cta.directions}
          </a>
        </div>

        <ul className="col-span-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {t.items.filter((b) => b.photo).map((b) => (
            <li key={b.name}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                <Image src={b.photo as string} alt={b.photoAlt} fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <h3 className="type-h3 mt-5">{b.name}</h3>
              <p className="mt-2 text-muted">{b.text}</p>
            </li>
          ))}
          {t.items.filter((b) => !b.photo).map((b) => (
            <li key={b.name} className="border-t border-line pt-6 sm:col-span-2">
              <h3 className="type-h3">{b.name}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
