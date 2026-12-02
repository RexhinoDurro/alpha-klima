import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { realPhotos } from "@/content/media";

/** Alpha Klima's own photos in one scrolling strip: the proof that this is a real shop. */
export function PhotoRail({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="rail-title" className="section-y-sm">
      <div className="page-x flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id="rail-title" className="type-h3">{dict.rail.title}</h2>
        <p className="type-small text-muted">{dict.rail.sub}</p>
      </div>
      <ul className="rail mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[max(20px,calc((100vw-1280px)/2+48px))] pb-2 md:gap-4">
        {realPhotos.map((p, i) => (
          <li key={p.src} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[26rem]">
            <figure>
              <div className={`relative overflow-hidden rounded-[var(--radius-md)] bg-surface-2 ${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Image src={p.src} alt={p.caption[locale]} fill sizes="(min-width: 1024px) 26rem, (min-width: 640px) 42vw, 72vw" className="object-cover" />
              </div>
              <figcaption className="type-small mt-3 text-muted">{p.caption[locale]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
