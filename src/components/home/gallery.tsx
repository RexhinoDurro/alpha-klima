import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { realPhotos } from "@/content/media";
import { SectionHead } from "@/components/ui/section-head";

/** The shop's own photos, all 4:3, three equal columns. */
export function Gallery({ locale, dict, count = 6, link = true }: { locale: Locale; dict: Dictionary; count?: number; link?: boolean }) {
  return (
    <section aria-labelledby="gallery-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="gallery-title" title={dict.rail.title} sub={dict.rail.sub} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {realPhotos.slice(0, count).map((p) => (
            <li key={p.src}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                  <Image src={p.src} alt={p.caption[locale]} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="type-small mt-3 text-center text-muted">{p.caption[locale]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {link && (
          <div className="mt-12 flex justify-center">
            <Link href={localePath(locale, paths.about)} className="btn btn-line">{dict.nav.about}</Link>
          </div>
        )}
      </div>
    </section>
  );
}
